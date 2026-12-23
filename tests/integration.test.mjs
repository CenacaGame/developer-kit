import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createCenaca } from "../tools/sdk.mjs";
import { createPublisher } from "../tools/publisher.mjs";
import { checkoutLink } from "../examples/checkout-link.mjs";
import { checkReceipt, checkPayout } from "../examples/receipts.mjs";

const fixtures = {
  id: "ord_" + "b".repeat(40), game: "garden", order_ref: "local-1",
  buyer_cid: "CPLAYER123", item: "Map pack", amount_micros: "1500000"
};
const paid = { ...fixtures, purpose: "item", currency: "USD", status: "paid", test_mode: false };
const platform = "https://demo.invalid";
const sdk = createCenaca({ gameId: "garden", serverKey: "offline-placeholder", platform });

test("SDK walkthrough fulfills the same order exactly once", () => {
  const result = execFileSync(process.execPath,
    [fileURLToPath(new URL("../examples/demo.mjs", import.meta.url))], { encoding: "utf8" });
  assert.equal(result.match(/→ unlocked/g)?.length, 1);
  assert.match(result, /already delivered/);
  assert.match(result, /wait and reconcile/);
});

test("only a confirmed non-test receipt can deliver an item", () => {
  assert.equal(checkReceipt(fixtures, paid), "deliver");
  for (const [status, decision] of [
    ["pending", "wait"], ["processing", "wait"], ["expired", "closed"],
    ["cancelled", "closed"], ["unknown", "review"]
  ]) assert.equal(checkReceipt(fixtures, { ...paid, status }), decision);
  assert.equal(checkReceipt(fixtures, { ...paid, test_mode: true }), "test");
  assert.equal(checkReceipt(fixtures, { ...paid, test_mode: "false" }), "review");
  for (const key of [...Object.keys(fixtures), "currency", "purpose"]) {
    assert.equal(checkReceipt(fixtures, { ...paid, [key]: "mismatch" }), "review", key);
  }
});

test("checkout links keep the game tab open and reject unrelated destinations", () => {
  const url = "https://game.cenaca.com/checkout#" + paid.id;
  const anchor = checkoutLink({}, url);
  assert.deepEqual(anchor, { target: "_blank", rel: "noopener noreferrer", href: url });
  for (const candidate of [
    url.replace("https:", "http:"), url.replace(".com", ".com.example.org"),
    url.replace("checkout", "redirect"), url + "x", url.replace("#", "?next=1#")
  ]) assert.throws(() => checkoutLink({}, candidate));
});

test("a credit must match the saved hash, exact net amount and token", () => {
  const expectation = { txHash: "source-reference", settlementToken: "USDC", netMicros: "10125000" };
  const row = { ...expectation, creditedAmount: "10.125", status: "credited" };
  assert.equal(checkPayout(expectation, [row]), "matched");
  assert.equal(checkPayout(expectation, []), "wait");
  assert.equal(checkPayout(expectation, [row, row]), "review");
  for (const change of [
    { settlementToken: "USDT" }, { txHash: "another" }, { creditedAmount: "10.124999" },
    { creditedAmount: "10.1250001" }, { creditedAmount: 10.125 }, { status: "pending" },
    { status: "failed" }, { status: "refunded" }
  ]) assert.notEqual(checkPayout(expectation, [{ ...row, ...change }]), "matched");
});

test("paginated payout queries keep their filters and stop on a repeated cursor", async t => {
  const query = { cid: "CPLAYER123", token: "USDC", network: "ethereum", amount: "10",
    from: "0x" + "1".repeat(40) };
  let repeat = false;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, platform + "/developer/v1/player-payout-status");
    const { cursor, ...rest } = JSON.parse(init.body);
    assert.deepEqual(rest, query);
    return Response.json({ records: [cursor ? 2 : 1], nextCursor: cursor && !repeat ? null : "more" });
  });
  assert.deepEqual((await sdk.getPlayerPayoutStatus(query)).records, [1, 2]);
  repeat = true;
  await assert.rejects(sdk.getPlayerPayoutStatus(query), /Invalid payout page/);
});

test("server authorization uses state and a PKCE challenge", () => {
  const state = "s".repeat(32), challenge = "c".repeat(43);
  const url = new URL(sdk.authorizeUrl({ state, challenge }));
  assert.equal(url.origin, platform);
  assert.deepEqual(Object.fromEntries(url.searchParams), { game: "garden", state, challenge });
  assert.throws(() => sdk.authorizeUrl({ state: "short", challenge }));
});

test("publisher handles errors carried inside HTTP 200 responses", async t => {
  const publisher = createPublisher({ platform });
  t.mock.method(globalThis, "fetch", async (_, init) => {
    const { id } = JSON.parse(init.body);
    return Response.json({ id, result: { isError: true,
      structuredContent: { error: { status: 409, message: "Refresh context" } } } });
  });
  await assert.rejects(publisher.status(), { status: 409, message: "Refresh context" });
});

test("the documented batch lookup preserves missing IDs and rejects receipts for another game", async t => {
  const ids = ["ord_" + "1".repeat(40), "ord_" + "2".repeat(40)];
  const order = { id: ids[1], game: "garden" };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, platform + "/developer/v1/orders/batch");
    assert.deepEqual(JSON.parse(init.body), { ids });
    return Response.json({ orders: [order], missing: [ids[0]] });
  });
  assert.deepEqual(await sdk.getOrders(ids), { orders: [order], missing: [ids[0]] });
  order.game = "other";
  await assert.rejects(sdk.getOrders(ids), /Invalid Cenaca order batch/);
});

test("the guide set follows the manifest and llms.txt is the English guide", () => {
  const read = name => readFileSync(new URL("../" + name, import.meta.url), "utf8");
  const manifest = JSON.parse(read("tools/manifest.json"));
  const policy = manifest.creator.contentPolicy;
  const english = read("llms.txt");
  for (const key of ["gamblingGames", "disclosures", "variableProbabilities", "fairness", "withdrawals", "playerProtection"]) {
    assert.ok(english.includes(policy[key]), key);
  }
  assert.doesNotMatch(english, /prediction contracts|only actual contestants|spectator trading/i);
  for (const lang of manifest.languages) {
    const guide = read("docs/guides/" + lang + ".md");
    assert.ok(guide.length > 10000 && guide.includes("/developer/mcp"), lang);
    assert.ok(guide.includes("RTP") && guide.includes("gambling-and-withdrawals"), lang);
    assert.equal(guide.match(/^```/gm).length % 2, 0, lang);
  }
  assert.equal(read("llms.txt"), read("docs/guides/en.md"));
});
