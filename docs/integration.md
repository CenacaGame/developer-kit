# Connect a game server

[Player login](guides/en.md#player-login-and-access) · [Checkout](guides/en.md#checkout-receipts-and-fulfillment) · [Payouts](guides/en.md#withdrawal-integration-and-overdue-claims)

## Which files run where?

| File | Runtime and purpose |
| --- | --- |
| [sdk.mjs](../tools/sdk.mjs) | Trusted Node.js backend. Exchange access codes, verify game access, create orders, check receipts and query payouts. |
| [gateway.mjs](../tools/gateway.mjs) and [gateway-nginx.conf](../tools/gateway-nginx.conf) | HTTPS gateway using authorization code exchange with PKCE. The server verifies access before forwarding player context. |
| [browser.mjs](../tools/browser.mjs) | Optional fragment callback for a game implementing its own session exchange. This is a separate flow from the gateway. |
| [example.mjs](../tools/example.mjs) | Node.js 24+ sample store backed by SQLite. Serves API routes for a permanent map unlock. Supply your own game UI. |
| [checkout-link.mjs](../examples/checkout-link.mjs) | Browser helper for a link to the official checkout. |
| [demo.mjs](../examples/demo.mjs) | Offline walkthrough using simulated SDK responses. Never deploy its mock transport. |

## Run the gateway and shop

Set these values in your server's private environment. Never put credentials in client bundles, logs, chat, public listings or Git. Keep platform endpoint overrides unset for normal operation.

| Variable | Value |
| --- | --- |
| `GAME_URL` | Exact registered HTTPS game URL |
| `CENACA_GAME_ID` | Game ID from your publishing context |
| `CENACA_GAME_KEY` | Server key injected by the hosting environment |
| `CENACA_ORDERS_DB` | Absolute path to a persistent, writable, private SQLite file |

Start each service separately from the kit root, only on a trusted host.

```sh
node tools/gateway.mjs
```

```sh
node tools/example.mjs
```

Adapt the Nginx example to your own host, certificate and existing virtual hosts. The default ports are 3021 for the gateway and 3020 for the store, both loopback only. Only the trusted reverse proxy should inject the player headers. Keep the authenticated routes out of caches and omit callback query strings and session headers from logs.

## Follow one purchase

1. Request `GET /player` through the gateway to check the signed-in player and map ownership.
2. On a player action, send a same-origin `POST /shop/checkout` with JSON `{"sku":"map-pack"}`. The backend chooses the item, price and order reference.
3. When the response has a checkout URL, create a real link. Keep the game open while the player completes checkout.

```js
import { checkoutLink } from "./checkout-link.mjs";

if (order.checkout_url) {
  checkoutLink(document.querySelector("#pay"), order.checkout_url);
}
```

4. Use a same-origin `POST /shop/status` with JSON `{}` on return. After a timeout, look up the saved order. Only the server can grant inventory. Verify the expected order, buyer, game, item, amount, currency, purpose and test flag. Commit the grant and receipt together. The store also checks open orders in the background.

## Check a player payout

Use the verified CID from your own withdrawal record. Retrieve the current Relay route, check the network and supported token, and compare it with the agreed destination. The creator handles eligible payouts from its external wallet. A purchase or creator settlement does not establish that the player received a payout.

Query `getPlayerPayoutStatus` with the source wallet, CID, network, source token and exact gross amount. With the original transaction hash, check a specific transfer. Without a hash, the SDK follows pagination for all matches. Reconcile the final net amount and credited token, and use each network and hash pair once. Never send a second payment solely because the first lookup is empty.

See [the offline checks](../examples/receipts.mjs) and [the full payout rules](guides/en.md#withdrawal-integration-and-overdue-claims) before implementing withdrawals.
