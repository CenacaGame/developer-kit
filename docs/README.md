# Developer guides

[Quick start](../README.md) · [中文入门](../README.zh-CN.md) · [Publishing](publishing.md) · [Integration](integration.md)

[English](guides/en.md) · [简体中文](guides/zh.md) · [繁體中文](guides/zh-Hant.md) · [日本語](guides/ja.md) · [한국어](guides/ko.md) · [Français](guides/fr.md) · [Deutsch](guides/de.md) · [Español](guides/es.md) · [Português](guides/pt.md) · [Italiano](guides/it.md) · [Русский](guides/ru.md) · [العربية](guides/ar.md) · [हिन्दी](guides/hi.md) · [Bahasa Indonesia](guides/id.md) · [Türkçe](guides/tr.md) · [ไทย](guides/th.md) · [Tiếng Việt](guides/vi.md)

## Which version should I use?

This release bundles [manifest revision 26](../tools/manifest.json), dated 2026-12-23. These guides are snapshots from the official [developer portal](https://game.cenaca.com/developer). For the latest version, open the portal or request `https://game.cenaca.com/developer/llms.txt?lang=en` with the language code from the manifest.

Use [English](guides/en.md) for AI integrations. [llms.txt](../llms.txt) contains the same guide. Translations are reading aids. Keep API identifiers and category values exactly as returned by the live schema. The desktop CLI examples in the guides assume you are inside [tools/](../tools) with a separate private listing file.

| Topic | Reference |
| --- | --- |
| Publish and update | [AI agents](guides/en.md#publish-with-an-ai-agent) · [Sites](guides/en.md#connect-a-game-hosted-on-sites) · [Ownership handover](guides/en.md#take-over-an-existing-game-after-ownership-transfer) |
| Access and orders | [Login](guides/en.md#player-login-and-access) · [Checkout](guides/en.md#checkout-receipts-and-fulfillment) |
| Creator responsibilities | [Content and age](guides/en.md#game-content-and-age-requirements) · [Withdrawal and claims](guides/en.md#withdrawal-integration-and-overdue-claims) |
| Troubleshooting | [Verification](guides/en.md#troubleshooting-and-verification) · [Private reporting](../SECURITY.md) |

The public downloads for the SDK, gateway, sample store and publisher live under [tools/](../tools). The [examples/](../examples) and [tests/](../tests) directories add an offline walkthrough and integration checks.
