# dsh-plugin-guide

**手を動かす前に正しい問いを立てる：DSH プラグインの ENTRY / FLOW / BOOST の 3 層を整理し、実際の判定は専用の検査ツールへ委ねます。**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · **日本語** · [हिन्दी](README-hi.md) · [クイックスタート](#クイックスタート) · [設定](#設定) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![DeepSeek Harness Web UI 上の dsh-plugin-guide プラグイン詳細画面の実スクリーンショット](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*実スクリーンショット（2026-12-13、DSH `0.3.0-rc.1`）：Plugins → Installed 詳細画面で `DSH Plugin Guide` とコンポーネント状態 `1 total · 1 running` を表示。*


### 導入後にまず試す一言

> dsh-plugin-guide を使って現在のワークスペースを簡易チェックし、構造化サマリーを出力して。

## 概要

`dsh-plugin-guide` は DeepSeek Harness プラグインおよび拡張機能の品質を扱うコミュニティガイド層兼オンデマンド Agent スキルです。`ENTRY`（認識と起動）、`FLOW`（導入／設定／利用／更新／削除のユーザージャーニー）、`BOOST`（Cordis ベストプラクティス）の 3 層マップ、ホストバージョン差分、証跡ルールを体系化し、実際の適合チェックは [`dsh-standards`](https://github.com/PerryLink/dsh-standards) へ案内します。

## クイックスタート

1. DeepSeek Harness に `dsh-plugin-guide` を導入する：

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. マウント状態を確認する：

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. 対話からスキルをオンデマンド呼び出しして対象プラグインをレビューする：

```text
dsh-plugin-guide で ./my-plugin をレビューして：まず ENTRY の結論を出し、not-run の層を明示して。
```


### DSH Desktop マーケットプレイスから導入

すべての PerryLink プラグインは DSH Desktop 内蔵マーケットプレイスから閲覧できます：**マーケット → ソース → ソースを追加 → 貼り付け** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選択**。インストール時は引き続きマーケットの npm 本人確認とユーザー承認が必要です。

## 主な機能

- **3 層品質マップ**：`ENTRY`・`FLOW`・`BOOST` の 3 つの独立トラックを区別し、`static` ≠ `runtime`、`recognized` ≠ `pass`、`not-run` ≠ `pass` を明確化します。
- **明確なエコシステム分担**：本パッケージはガイド本文と検査ルーティングを担当し、実行本体は [`dsh-standards`](https://github.com/PerryLink/dsh-standards)、基礎条項は `dsh-plugin-spec`、新規プロジェクト雛形は [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start)（旧 `dsh-primer` は同役割から退役）が担います。
- **オンデマンド読込スキル**：`index.js` が `SKILL.md` を読み込み、ディレクトリ型 `resourceBase` で `dsh-plugin-guide` を登録するため、常駐システムプロンプトを肥大化させません。
- **ビルド不要で即動作**：コンパイル工程なし。アンインストール時は Cordis effect により登録が完全に解除されます。

## 動作の仕組み

![dsh-plugin-guide の組み込みとルーティング図](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` が `index.js` を読み込み、`SKILL.md` の YAML frontmatter を取り除いて `source: bundled` として `ctx.skills` に登録します。本文内の相対リンク（`docs/levels.md` や `docs/release-checklist.md` など）はディレクトリ型 `resourceBase` で解決され、実検査のために `npx dsh-standards` または `dsh-levels` へ誘導します。

## コマンド・ツール・インターフェース

| エントリ | 種別 | 説明 |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Agent スキル | オンデマンド読込の品質マップ、ホストバージョン差分、検査ルーティングスキル |
| `docs/levels.md` | ガイド文書 | ENTRY / FLOW / BOOST の 3 層分担を 1 ページで把握 |
| `docs/release-checklist.md` | ガイド文書 | プラグイン公開前セルフチェックリスト |

## 設定

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。本パッケージは Schemastery `Config` を宣言せず、`config.*` キーも読み取りません。`cordis.patch.yml` の `id` と `name` 行のみでマウントされます。

## セキュリティ境界・権限・既知の制限

- **宣言権限**：`fs:read` のみ（パッケージ内の `SKILL.md` と `docs/` の読み取り）。ネットワーク通信・外部コマンド実行は一切行いません。
- **公式認証やランキングではない**：本パッケージはコミュニティガイドおよび検査ルーティング層であり、認証・採点・ランキングは行いません。最新の API シグネチャや詳細は DSH 同梱の `dsh-doc` を正とします。

## 互換性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · ランタイム依存ゼロ · 最終検証 `dsh-v0.4.0-rc.1`（2026-12-27）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計ダウンロード数：**46,504**（2026-08-16〜2026-12-21、[公式 API 検証](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide)；CI・ミラー・クローラを含む npm 公式集計）
<!-- /automd:npm-downloads -->

## 応用と発展

- `dsh-standards` と組み合わせて ENTRY 静的認識や 3 層監査を実行する：

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **以前の雛形生成や `dsh-plugin-dev` CLI はどこへ行きましたか？** 新規プロジェクト雛形は [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) へ移行し（旧 `dsh-primer` は同役割から退役）、適合検査は [`dsh-standards`](https://github.com/PerryLink/dsh-standards) に集約されました。本パッケージはガイド層に専念します。
- **導入すると日常会話のコンテキストが重くなりますか？** いいえ。スキルはトリガーまたは明示呼び出し時にのみオンデマンドで読み込まれます。
- **なぜ `not-run` を `pass` と書いてはいけないのですか？** 証跡ルール上、すべての `pass` にはコマンド・成果物・環境・日付の添付が必要です。未実行の層は `not-run` のまま維持します。

## エコシステムと相互運用

`dsh-plugin-guide` は PerryLink DSH プラグインファミリーの一員として、`dsh-standards`・`dsh-primer`・`dsh-clinic` と連携します。全 99 プラグインの一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
npm test
npm run check
```

ライセンス：[Apache-2.0](LICENSE)。

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
