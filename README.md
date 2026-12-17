[![Cenaca Game Developer Kit](assets/cenaca-game.png)](https://game.cenaca.com/creator)

# Cenaca Game Developer Kit

[简体中文](README.zh-CN.md) · [Guides in 17 languages](docs/README.md) · [Developer portal](https://game.cenaca.com/developer) · [Publish a game](https://game.cenaca.com/creator) · [Watch the film](https://x.com/CenacaGame/status/2133583530261352611)

**Have a game that runs in a browser?** Connect player sign-in, verify purchases on your server, then publish a listing with an AI agent or the Node.js CLI.

[**Cenaca Game**](https://game.cenaca.com) is a platform for playing and publishing browser games. The [CenacaGame organization](https://github.com/CenacaGame) maintains the integration tools here. You host your game and control its code. Players open its link and use their Cenaca account.

## Try a purchase in under a minute

Use **Node.js 24+**. The demo runs offline after download. No package installation, key, account or payment is needed.

```sh
git clone https://github.com/CenacaGame/developer-kit.git
cd developer-kit
node examples/demo.mjs
node --test
```

The demo calls the real SDK with simulated responses. A player buys a map pack. Two identical receipts unlock it once. A separate payout lookup starts with no record and ends with a matching net credit. Try changing the amount in the [fixture](examples/demo.mjs) and see which check catches it.

## Choose your next step

| I want to… | Start here |
| --- | --- |
| Publish with my AI agent | [Creator workflow](docs/publishing.md) · [Plain-text instructions](llms.txt) |
| Check a listing from the terminal | [CLI](tools/publish-example.mjs) · [Listing template](examples/listing.example.json) |
| Host a browser game | [Direct hosting or Sites](docs/guides/en.md#connect-a-game-hosted-on-sites) · [Nginx configuration](tools/gateway-nginx.conf) |
| Sign players in | [Access gateway](tools/gateway.mjs) · [Server SDK](tools/sdk.mjs) · [Browser callback](tools/browser.mjs) |
| Sell an item and handle retries | [Node + SQLite store](tools/example.mjs) · [Checkout link](examples/checkout-link.mjs) · [Receipt tests](tests/integration.test.mjs) |
| Check a player payout | [Reconciliation guide](docs/guides/en.md#withdrawal-integration-and-overdue-claims) · [Example checks](examples/receipts.mjs) |
| Update a game I received | [Ownership handover](docs/guides/en.md#take-over-an-existing-game-after-ownership-transfer) |
| Browse the API | [Integration map](docs/integration.md) · [Machine-readable manifest](tools/manifest.json) |

### Already have an AI coding agent?

Copy this prompt into the project containing your game.

> Please read https://game.cenaca.com/developer and publish my game on Cenaca Game.

Review the full creator CID and proposed hostname before registering a domain. Confirm publication separately after reviewing the final listing. Keep your server key and authorization files outside the repository and the public game directory.

## Get help

For a documentation or sample issue, [open an issue](https://github.com/CenacaGame/developer-kit/issues) with a minimal, synthetic example. For private reports, see [Security](SECURITY.md). Follow [@CenacaGame](https://x.com/CenacaGame) for updates.

The toolkit includes a snapshot of the public developer portal. Check the [live English guide](https://game.cenaca.com/developer/llms.txt?lang=en) before releasing. See [the documentation index](docs/README.md) for the source and version.
