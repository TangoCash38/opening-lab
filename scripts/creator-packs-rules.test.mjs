import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (rel) => readFileSync(join(root, rel), "utf8");

test("creator agreement is private, linked, and required before submit", () => {
  const page = src("src/components/opening-lab/creator-packs-agreement.tsx");
  const route = src("src/routes/creator-packs_.agreement.tsx");
  const become = src("src/components/opening-lab/creator-packs-become.tsx");
  const editor = src("src/components/opening-lab/creator-packs-editor.tsx");
  const server = src("src/lib/creator-packs.server.ts");
  assert.match(route, /noindex, nofollow/);
  assert.match(page, /You keep 70%/);
  assert.match(page, /Opening Lab keeps 30%/);
  assert.match(page, /may adjust the price/);
  assert.match(page, /only on Opening Lab/);
  assert.match(page, /Stripe Connect/);
  assert.match(page, /once a month/);
  assert.match(page, /You keep ownership/);
  assert.match(page, /you have not copied text, annotations/);
  assert.match(page, /worldwide, non-exclusive licence/);
  assert.match(page, /buyers who already bought it/);
  assert.match(page, /moral rights/);
  assert.match(page, /reasonable legal costs/);
  assert.match(page, /support@openinglab.co.uk/);
  assert.match(page, /remove a live learning pack/);
  assert.match(src("src/lib/creator-packs-agreement.ts"), /2026-12-03/);
  assert.doesNotMatch(src("src/lib/creator-packs-agreement.ts"), /2026-11-30/);
  assert.match(page, /ceasing to trade/);
  assert.match(page, /Keep your own copies/);
  assert.match(page, /licence in Your/);
  assert.match(src("src/routes/terms.tsx"), /within 30 days of your purchase/);
  assert.match(src("src/routes/terms.tsx"), /your rights as a UK consumer/);
  assert.match(src("src/routes/terms.tsx"), /You do not own the/);
  assert.match(server, /STRIPE_TERMS_OF_SERVICE_URL/);
  assert.match(server, /confirmation_emailed_at is null/);
  assert.match(src("src/lib/email.server.ts"), /creatorPackPurchaseMail/);
  assert.match(src("src/lib/email.server.ts"), /Before you paid, you confirmed/);
  assert.match(src("src/lib/email.server.ts"), /Terms of Use/);
  assert.match(src("migrations/0016_creator_pack_confirmation.sql"), /confirmation_emailed_at/);
  assert.match(page, /share of that refund is reversed/);
  assert.match(page, /Tax on your share is your responsibility/);
  assert.match(page, /checked by a solicitor/);
  assert.doesNotMatch(page, /—|–/);
  assert.match(become, /\/creator-packs\/agreement/);
  assert.match(editor, /\/creator-packs\/agreement/);
  assert.match(editor, /data-creator-accept/);
  assert.match(server, /acceptedAgreement/);
  assert.match(server, /creator_agreement_acceptances/);
  assert.match(server, /CREATOR_SUBMIT_LIMIT/);
  assert.match(server, /coolingOffAccepted/);
  assert.match(server, /consent_collection/);
  assert.doesNotMatch(src("src/lib/stripe.server.ts"), /consent_collection|coolingOffAccepted/);
  assert.match(src("migrations/0015_creator_pack_consent.sql"), /creator_agreement_acceptances/);
  assert.match(src("migrations/0015_creator_pack_consent.sql"), /cooling_off_accepted_at/);
  assert.match(src("src/routes/terms.tsx"), /title="Creator learning packs"/);
  assert.match(src("src/routes/terms.tsx"), /Opening Lab is the seller/);
  assert.doesNotMatch(src("src/routes/terms.tsx"), /—|–/);
});

test("cooling-off consent is recorded and repeated on the confirmation", () => {
  const run = spawnSync(
    process.execPath,
    [
      "--experimental-strip-types",
      "--input-type=module",
      "-e",
      `
        import {
          CREATOR_PACK_COOLING_OFF_VERSION,
          CREATOR_PACK_COOLING_OFF_WORDING,
          coolingOffRecord,
          creatorPackPurchaseConfirmation,
        } from "./src/lib/creator-packs-cooling-off.ts";
        if (CREATOR_PACK_COOLING_OFF_VERSION !== "2026-11-30") process.exit(2);
        if (!CREATOR_PACK_COOLING_OFF_WORDING.includes("14-day right to cancel")) process.exit(3);
        if (/[\\u2013\\u2014]/.test(CREATOR_PACK_COOLING_OFF_WORDING)) process.exit(4);
        const saved = coolingOffRecord({
          coolingOffVersion: "2026-11-30",
          coolingOffWording: CREATOR_PACK_COOLING_OFF_WORDING,
          coolingOffAcceptedAt: "2026-11-30T12:00:00.000Z",
        });
        if (!saved || saved.acceptedAt !== "2026-11-30T12:00:00.000Z") process.exit(5);
        if (coolingOffRecord({ coolingOffVersion: "2026-11-30" })) process.exit(6);
        if (coolingOffRecord(null)) process.exit(7);
        const note = creatorPackPurchaseConfirmation(CREATOR_PACK_COOLING_OFF_WORDING);
        if (!note.startsWith("Payment received. This learning pack is unlocked.")) process.exit(8);
        if (!note.includes(CREATOR_PACK_COOLING_OFF_WORDING)) process.exit(9);
        if (creatorPackPurchaseConfirmation(null) !== "Payment received. This learning pack is unlocked.") process.exit(10);
      `,
    ],
    { cwd: root, encoding: "utf8" },
  );
  assert.equal(run.status, 0, run.stderr || run.stdout);
});

test("split, review, refund, and Play tiers", () => {
  const run = spawnSync(
    process.execPath,
    [
      "--experimental-strip-types",
      "--input-type=module",
      "-e",
      `
        import { splitSalePence, creatorSharePence } from "./src/lib/creator-packs-payout.ts";
        import { reversalForRefund } from "./src/lib/creator-packs-refund.ts";
        import { reviewDecision } from "./src/lib/creator-packs-review-decision.ts";
        import { submitIsLimited, CREATOR_SUBMIT_LIMIT } from "./src/lib/creator-packs-limits.ts";
        import { playSkuForCreatorPence, creatorPenceForPlaySku, nearestPlayTier } from "./src/lib/creator-packs-play.ts";
        import { describePackEdits } from "./src/lib/creator-packs-edits.ts";

        const a = splitSalePence(250);
        if (a.creatorPence !== 175 || a.platformPence !== 75) process.exit(2);
        const b = splitSalePence(100);
        if (b.creatorPence !== 70 || b.platformPence !== 30) process.exit(3);
        const c = splitSalePence(1);
        if (c.creatorPence + c.platformPence !== 1) process.exit(4);
        if (creatorSharePence(0) !== 0) process.exit(5);
        if (splitSalePence(101).creatorPence !== 71) process.exit(6);

        const full = reversalForRefund({
          saleAmountPence: 250,
          creatorSharePence: 175,
          alreadyReversedPence: 0,
          amountRefundedPence: 250,
        });
        if (full.reversalPence !== 175 || full.fullyRefunded !== true) process.exit(7);
        const partial = reversalForRefund({
          saleAmountPence: 250,
          creatorSharePence: 175,
          alreadyReversedPence: 0,
          amountRefundedPence: 100,
        });
        if (partial.reversalPence !== 70 || partial.fullyRefunded !== false) process.exit(8);
        const again = reversalForRefund({
          saleAmountPence: 250,
          creatorSharePence: 175,
          alreadyReversedPence: 70,
          amountRefundedPence: 100,
        });
        if (again.reversalPence !== 0) process.exit(9);

        const sent = reviewDecision({ action: "return", finalPrice: "", suggestedPence: 250, note: "Too short" });
        if (sent.ok) process.exit(10);
        const back = reviewDecision({
          action: "return",
          finalPrice: "",
          suggestedPence: 250,
          note: "Please shorten the comments on move 3.",
        });
        if (!back.ok || back.status !== "returned") process.exit(11);
        const live = reviewDecision({ action: "approve", finalPrice: "", suggestedPence: 250, note: "" });
        if (!live.ok || live.status !== "live" || live.finalPence !== 250) process.exit(12);
        const priced = reviewDecision({ action: "approve", finalPrice: "3.00", suggestedPence: 250, note: "" });
        if (!priced.ok || priced.finalPence !== 300) process.exit(13);
        const bad = reviewDecision({ action: "approve", finalPrice: "nope", suggestedPence: 250, note: "" });
        if (bad.ok) process.exit(14);

        if (!submitIsLimited(CREATOR_SUBMIT_LIMIT)) process.exit(15);
        if (submitIsLimited(CREATOR_SUBMIT_LIMIT - 1)) process.exit(16);
        if (playSkuForCreatorPence(250) !== "creator_pack_250") process.exit(17);
        if (playSkuForCreatorPence(400) !== null) process.exit(18);
        if (creatorPenceForPlaySku("creator_pack_150") !== 150) process.exit(19);
        const near = nearestPlayTier(400);
        if (!near || near.pence !== 300 || near.exact) process.exit(20);
        const exact = nearestPlayTier(250);
        if (!exact || !exact.exact || exact.label !== "£2.50") process.exit(21);
        const same = describePackEdits(
          { name: "Quiet", blurb: "", pricePence: 250, lines: [{ name: "A", comments: ["Hi"] }] },
          { name: "Quiet", blurb: "", pricePence: 250, lines: [{ name: "A", comments: ["Hi"] }] },
        );
        if (same !== "") process.exit(22);
        const changed = describePackEdits(
          { name: "Quiet", blurb: "Old", pricePence: 250, lines: [{ name: "A", comments: ["Hi"] }] },
          { name: "Calm", blurb: "Old", pricePence: 199, lines: [{ name: "A", comments: ["Hello"] }] },
        );
        if (!changed.includes("£2.50") || !changed.includes("£1.99") || !changed.includes("title") || !changed.includes("comment")) process.exit(23);
      `,
    ],
    { cwd: root, encoding: "utf8" },
  );
  assert.equal(run.status, 0, run.stderr || run.stdout);
});

test("webhook reverses a creator refund and records a lost dispute", () => {
  const webhook = src("src/lib/stripe.server.ts");
  const server = src("src/lib/creator-packs.server.ts");
  assert.match(webhook, /charge\.refunded/);
  assert.match(webhook, /refundCreatorPackCharge/);
  assert.match(webhook, /charge\.dispute\.created/);
  assert.match(webhook, /charge\.dispute\.closed/);
  assert.match(webhook, /syncCreatorPackDispute/);
  assert.match(server, /transfers\.createReversal/);
  assert.match(server, /delete from creator_pack_unlocks/);
  assert.match(server, /status === "lost"/);
  assert.match(server, /channel = 'play'/);
  assert.match(server, /verifyPlayOneTimeProduct/);
  assert.match(server, /not_connected/);
});
