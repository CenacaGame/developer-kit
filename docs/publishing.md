# From a game folder to a listing

[Full guide](guides/en.md#publish-with-an-ai-agent) · [中文指南](guides/zh.md) · [Creator portal](https://game.cenaca.com/creator)

Your game needs a working HTTPS site and backend. The listing tools handle publication on Cenaca Game. Prepare the game files on hosting you control and verify the site before publishing. See the [Sites workflow](guides/en.md#connect-a-game-hosted-on-sites) if you use Sites.

## Pick a publishing route

| Route | Where to start |
| --- | --- |
| Manual | Sign in at the creator portal and choose manual publishing. |
| Connected Cenaca Creator | Use the connected integration with OAuth and the `creator.publish` scope at `https://game.cenaca.com/developer/creator/mcp`. List your games, open the intended project and check its publishing context. |
| Standalone agent | Use the [publisher client](../tools/publisher.mjs) with `https://game.cenaca.com/developer/mcp`. Follow the device authorization flow in the English guide. |
| Node.js CLI | Follow the preflight below. This uses the standalone publisher. |

The connected and standalone routes use different authorization flows. Use one route per task. For an existing game, verify its game ID before continuing. A recipient of a game should use the [handover workflow](guides/en.md#take-over-an-existing-game-after-ownership-transfer).

## Check a listing without uploading

Copy [listing.example.json](../examples/listing.example.json) to a private work directory as `listing.json`. Replace the sample name, prefix, public IP and category with your own. The template uses the published API category for tower defense. Use a valid category from the live schema. Keep `integration_confirmed` false during setup.

Place your files next to the JSON or update their relative paths.

| File | Use |
| --- | --- |
| `logo.png` | Game logo, up to 512 KiB |
| `main-cover.webp` | 16:10 cover, up to 1 MiB. Keep essential artwork in the top half. |
| `garden.webp` | Supply 1–5 real 16:9 promotional images, up to 1 MiB each. |
| Optional `video_file` | One 16:9 MP4 up to 64 MiB |

Run from the repository root with your own path.

```sh
node tools/publish-example.mjs check /path/to/listing.json
```

This command needs internet access to read the public publishing schema. It checks local files without uploading media, requesting a grant or publishing. A successful result contains `ready_for_authorization` and `uploaded: false`. It does not reserve the domain.

## Publish deliberately

1. Set `CENACA_PUBLISH_STATE_DIR` to a separate private directory for this game outside Git, cloud sync folders and the web root. Keep the default platform endpoint.
2. Run the CLI with `authorize` in place of `check`. Review the signed-in account in your browser. Treat the verification link and all authorization files as confidential.
3. Run `domain` and review the full owner CID and target. Register a new name only with separate approval. Deleted names cannot be reused. Follow the returned instructions for binding and HTTPS.
4. Use `key` only for first-time backend setup. The CLI writes `game-server.env` to the private state directory. Configure the [server](integration.md), then test access and checkout. Keep any existing key intact.
5. After testing, set `integration_confirmed` to true. The first `submit` can upload media and request confirmation. Check the complete CID, title, address, pricing and media before expressly approving publication. A successful submission goes live.
6. If a command times out, look up the existing game and current status first. Check `get_integration_status` before retrying an uncertain publication.

The complete command sequence and confirmation protocol are in the [English guide](guides/en.md#publish-with-an-ai-agent).
