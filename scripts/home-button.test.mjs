import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "package.json"));
const src = (rel) => readFileSync(join(root, rel), "utf8");

test("every main overlay and standalone page has the shared Home control", () => {
  const overlays = [
    "slav-pack-notice",
    "line-finish-note",
    "nearly-there",
    "italian-mastery-modal",
    "line-result-modal",
    "free-try-card",
    "unlock-modal",
    "subscribe-modal",
    "onboarding",
    "landing-menu",
    "lang-picker",
    "train-view",
    "square-memory",
    "grandmaster-vision",
    "legal-page",
    "lessons-view",
    "creator-packs-frame",
    "app-shell",
  ];
  for (const file of [
    ...overlays.map((name) => "src/components/opening-lab/" + name + ".tsx"),
    "src/routes/login.tsx",
    "src/routes/reset-password.tsx",
    "src/routes/__root.tsx",
    "src/lib/error-component.tsx",
  ]) {
    assert.match(src(file), /<Home(?:Button|OverlayBar)\b/, file);
  }
  const button = src("src/components/opening-lab/home-button.tsx");
  assert.match(button, /aria-label=\{label\}/);
  assert.match(button, /localT\("Home"\)/);
  assert.match(src("src/styles.css"), /\.shared-home-btn \{[\s\S]*?min-height: 44px;/);
});

test("Home leaves separate pages directly and never combines history.back with navigation", () => {
  const navigation = src("src/components/opening-lab/home-button.tsx");
  assert.match(navigation, /window\.location\.assign\("\/"\)/);
  assert.doesNotMatch(navigation, /history\.(back|go)\(/);
  assert.doesNotMatch(src("src/lib/home-navigation.ts"), /history\.(back|go)\(/);
});

test("going Home releases nested overlay history without traversing it", () => {
  const ts = require("typescript");
  const js = ts.transpileModule(src("src/lib/overlay-history.ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  vm.runInNewContext(js, { module: mod, exports: mod.exports, setTimeout, clearTimeout });
  const { bindOverlayHistory, abandonOverlayHistory } = mod.exports;

  const listeners = new Set();
  let backs = 0;
  const win = {
    history: {
      state: null,
      pushState(data) {
        this.state = data;
      },
      back() {
        backs += 1;
      },
    },
    addEventListener(_type, fn) {
      listeners.add(fn);
    },
    removeEventListener(_type, fn) {
      listeners.delete(fn);
    },
  };
  let closed = 0;
  const first = bindOverlayHistory(win, { id: "first", onPop: () => closed++ });
  const second = bindOverlayHistory(win, { id: "second", onPop: () => closed++ });
  abandonOverlayHistory(win);
  first.release();
  second.release();
  assert.equal(backs, 0);
  assert.equal(closed, 0);
  assert.equal(first.isActive(), false);
  assert.equal(second.isActive(), false);
  assert.equal(listeners.size, 0);

  const next = bindOverlayHistory(win, { id: "next", onPop: () => closed++ });
  assert.equal(next.isActive(), true);
});
