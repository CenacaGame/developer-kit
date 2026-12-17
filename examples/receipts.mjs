// Pure decisions only. The game server must fetch the receipt and supply the
// expected values from its own purchase record. Do not accept client receipts.
export function checkReceipt(purchase, receipt) {
  if (!receipt || !purchase || !/^ord_[0-9a-f]{40}$/.test(purchase.id) ||
      !/^[1-9][0-9]*$/.test(purchase.amount_micros) ||
      !["id", "game", "buyer_cid", "order_ref", "item", "amount_micros"].every(
        field => typeof purchase[field] === "string" && purchase[field].length > 0 &&
                 receipt[field] === purchase[field]
      ) || receipt.currency !== "USD" || receipt.purpose !== "item" ||
      typeof receipt.test_mode !== "boolean") return "review";
  if (receipt.test_mode) return "test";
  if (["processing", "pending"].includes(receipt.status)) return "wait";
  if (["cancelled", "expired"].includes(receipt.status)) return "closed";
  return receipt.status === "paid" ? "deliver" : "review";
}

// Call after matching the original CID, sender, token, network and exact amount.
// The game promises a net amount in a specific settlement token.
export function checkPayout(expected, records) {
  if (!Array.isArray(records) || !expected?.txHash ||
      !["USDT", "USDC"].includes(expected.settlementToken) ||
      !/^[1-9][0-9]*$/.test(expected.netMicros)) return "review";
  if (!records.length) return "wait";
  const [row] = records;
  if (records.length !== 1 || row?.txHash !== expected.txHash) return "review";
  if (row.status !== "credited") return "wait";
  if (row.settlementToken !== expected.settlementToken ||
      typeof row.creditedAmount !== "string" ||
      !/^\d+(?:\.\d{1,6})?$/.test(row.creditedAmount)) return "review";
  const [whole, fraction = ""] = row.creditedAmount.split(".");
  const net = BigInt(whole) * 1000000n + BigInt(fraction.padEnd(6, "0"));
  return net === BigInt(expected.netMicros) ? "matched" : "review";
}
