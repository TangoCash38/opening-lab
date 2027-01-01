import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");

test("Free tier: Italian Game is 100% free (all 10 lines) and all 12 other live packs are fully locked", () => {
  const catalogSrc = fs.readFileSync(path.join(root, "src/lib/catalog.ts"), "utf8");
  const pricingSrc = fs.readFileSync(path.join(root, "src/data/pricing.ts"), "utf8");
  const packsSrc = fs.readFileSync(path.join(root, "src/data/packs.ts"), "utf8");

  assert.match(catalogSrc, /export const FREE_FULL_PACK_ID = "italian-white"/);
  assert.match(catalogSrc, /"italian-white": \["it1", "it2", "it3", "it4", "it5", "it6", "it7", "it8", "it9", "it10"\]/);
  assert.doesNotMatch(catalogSrc, /"caro-kann-black": \["ckb1"\]/);
  assert.doesNotMatch(catalogSrc, /"opening-traps": \["ot1"\]/);
  assert.doesNotMatch(catalogSrc, /"scotch": \["sg1"\]/);
  assert.match(pricingSrc, /FREE_PACK_IDS = new Set\(\["italian-white"\]\)/);

  // Italian pack in packs.ts is free and has the upgraded Blackburne Shilling (it8) and 3...h6 (it10) lines
  assert.match(packsSrc, /id: "italian-white",[\s\S]{0,200}isFree: true,/);
  assert.match(packsSrc, /id: "it8",[\s\S]{0,120}Blackburne Shilling 3\.\.\.Nd4/);
  assert.match(packsSrc, /id: "it10",[\s\S]{0,120}Anti-Fried Liver: 3\.\.\.h6/);
});

test("Version-aware Play gate: 1.0.10 gets 5 paid singles, 1.0.11+ (v12+) gets all 12, Italian never sold", () => {
  const playSkusSrc = fs.readFileSync(path.join(root, "src/lib/play-skus.ts"), "utf8");
  const launcherSrc = fs.readFileSync(
    path.join(root, "android/app/src/main/java/uk/co/openinglab/LauncherActivity.java"),
    "utf8",
  );
  const billingSrc = fs.readFileSync(
    path.join(root, "android/app/src/main/java/uk/co/openinglab/PlayBilling.java"),
    "utf8",
  );

  // Native WebView reports versionName+versionCode in UA and getVersionCode() on JS bridge
  assert.match(launcherSrc, /BuildConfig\.VERSION_NAME \+ "\+" \+ BuildConfig\.VERSION_CODE/);
  assert.match(billingSrc, /public int getVersionCode\(\)/);
  assert.match(billingSrc, /public String getVersionName\(\)/);

  // Compile and run play-skus.ts directly in node
  const tmpDir = path.join(root, "scripts/.generated-free-italian-test");
  fs.mkdirSync(tmpDir, { recursive: true });
  try {
    const out = path.join(tmpDir, "play-skus.mjs");
    execFileSync("npx", ["esbuild", path.join(root, "src/lib/play-skus.ts"), "--bundle", "--format=esm", "--outfile=" + out], { cwd: root });
    const check = execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `
        import { currentPlayAppSellsPack, playSkuForPackId, PLAY_PATH_B_PACK_IDS } from "${out}";
        // Italian is never sold, but SKU still exists for past buyers
        if (currentPlayAppSellsPack("italian-white", 11) !== false) throw new Error("italian 1.0.10");
        if (currentPlayAppSellsPack("italian-white", 12) !== false) throw new Error("italian 1.0.11");
        if (currentPlayAppSellsPack("italian-white", 13) !== false) throw new Error("italian 1.0.12");
        if (!PLAY_PATH_B_PACK_IDS.includes("italian-white")) throw new Error("past italian sku missing");
        if (playSkuForPackId("italian-white") !== "pack_italian_white") throw new Error("sku id");

        // 1.0.10 (null / 11): Caro-Kann sold, French NOT sold
        if (currentPlayAppSellsPack("caro-kann-black", null) !== true) throw new Error("caro 1.0.10");
        if (currentPlayAppSellsPack("french-black", null) !== false) throw new Error("french 1.0.10");
        if (currentPlayAppSellsPack("french-black", 11) !== false) throw new Error("french v11");

        // 1.0.11+ (12 / 13): all 12 locked packs sold
        const all12 = ["scotch","opening-traps","caro-kann-black","london","qg-white","french-black","ruy-lopez-white","sicilian-black","qgd-black","slav-defence","nimzo-indian-black","kings-indian-black"];
        for (const id of all12) {
          if (currentPlayAppSellsPack(id, 12) !== true) throw new Error("v12 missing " + id);
          if (currentPlayAppSellsPack(id, 13) !== true) throw new Error("v13 missing " + id);
        }
        `,
      ],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(check, "");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("Italian finish moment: clean completion card + White is sorted next screen, no confetti, no Play on", () => {
  const modalSrc = fs.readFileSync(
    path.join(root, "src/components/opening-lab/italian-mastery-modal.tsx"),
    "utf8",
  );
  const trainSrc = fs.readFileSync(
    path.join(root, "src/components/opening-lab/train-view.tsx"),
    "utf8",
  );

  assert.match(modalSrc, /Italian Game, \{pack\.lines\.length\} lines, \{moveCount\} moves, mastered/);
  assert.match(modalSrc, /White is sorted\./);
  assert.match(modalSrc, /Add the Caro-Kann · £1\.99/);
  assert.match(modalSrc, /Or unlock all 13 packs · £10\.99/);
  assert.match(modalSrc, /Every pack, plus any we add later\. One payment, no subscription\./);
  assert.match(modalSrc, /13 packs for less than the price of six/);
  assert.match(modalSrc, /Not now/);
  assert.doesNotMatch(modalSrc, /lifetime/i);
  assert.doesNotMatch(modalSrc, /confetti/i);
  assert.doesNotMatch(modalSrc, /Play on/i);
  assert.match(trainSrc, /isLastItalianLine/);
  assert.match(trainSrc, /setShowItalianMastery\(true\)/);
});
