// Offline walkthrough. The SDK sends all requests to an in-memory fixture.
// Run as its own process. The mock and the Set below are for demonstration only.
import assert from "node:assert/strict";
import { createCenaca } from "../tools/sdk.mjs";
import { checkReceipt, checkPayout } from "./receipts.mjs";

const gameId = "offline-garden";
const cid = "CPLAYER123";
const platform = "https://demo.invalid";
const api = createCenaca({ gameId, serverKey: "offline-placeholder", platform });
const saved = {
  game: gameId, buyer_cid: cid, order_ref: "local-purchase-1",
  item: "Map pack", amount_micros: "1500000"
};
const receipt = {
  ...saved, id: "ord_" + "a".repeat(40), purpose: "item", currency: "USD",
  status: "pending", test_mode: false
};
const granted = new Set();
const query = {
  cid, network: "ethereum", from: "0x" + "1".repeat(40),
  amount: "10.25", token: "USDT"
};
const expected = {
  txHash: "0x" + "a".repeat(64), settlementToken: "USDT", netMicros: "10125000"
};
const credit = {
  txHash: expected.txHash, status: "credited",
  creditedAmount: "10.125000", settlementToken: "USDT"
};
let creditVisible = false;
async function fixture(url, options) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, platform);
  const body = options.body ? JSON.parse(options.body) : {};
  switch (pathname) {
    case "/developer/v1/access/verify":
      return Response.json({ allowed: true, game: gameId, player: { cid } });
    case "/developer/v1/orders":
      assert.equal(body.currency, "USD");
      assert.equal(body.amount, "1.50");
      assert.equal(body.order_ref, saved.order_ref);
      return Response.json(receipt);
    case "/developer/v1/orders/" + receipt.id:
      return Response.json(receipt);
    case "/developer/v1/player-payout-status":
      assert.deepEqual(body, { ...query, txHash: expected.txHash });
      return Response.json({ records: creditVisible ? [credit] : [], nextCursor: null });
    default:
      throw new Error("Unexpected fixture request");
  }
}

const original = globalThis.fetch;
try {
  globalThis.fetch = fixture;
  console.log("Cenaca Game  /  Offline demo  /  No network or real payments");
  const session = "mock-session";
  const access = await api.verifyAccess(session);
  assert.ok(access.allowed && access.game === gameId && access.player.cid === saved.buyer_cid);
  console.log("1. Player verified for Tower Garden");
  const order = await api.createOrder({
    playerSession: session, orderRef: saved.order_ref, item: saved.item, amount: "1.50"
  });
  saved.id = order.id;
  console.log("2. Map pack · 1.50 USD ·", checkReceipt(saved, order));
  receipt.status = "paid";
  for (const event of ["First payment receipt", "Same receipt again"]) {
    const result = checkReceipt(saved, await api.getOrder(saved.id));
    assert.equal(result, "deliver");
    const duplicate = granted.has(saved.id);
    if (!duplicate) granted.add(saved.id);
    console.log("3.", event, duplicate ? "→ already delivered" : "→ unlocked");
  }
  assert.equal(granted.size, 1);
  console.log("4. Separate player payout · lookup only");
  for (creditVisible of [false, true]) {
    const { records } = await api.getPlayerPayoutStatus({ ...query, txHash: expected.txHash });
    const state = checkPayout(expected, records);
    assert.equal(state, creditVisible ? "matched" : "wait");
    console.log("  ", state === "wait" ? "No record yet → wait and reconcile" :
      "Credited → 10.125000 USDT matched");
  }
} finally {
  globalThis.fetch = original;
}
