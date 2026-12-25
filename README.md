# Oyasumi Tracker

## Setup

私しか使わないだろうからメモだけ

1. .env と Repository secrets, Repository variable は同じ内容を書くが、Repository secrets と Repository variable ではダブルクォーテーションは不要
1. `pnpm start` で実行する

Node.js と pnpm のバージョンは package.json の `devEngines` で指定している

## Development

- `pnpm check` で型チェック、lint、フォーマット、テストをまとめて確認する
- `pnpm format` と `pnpm lint:fix` で自動修正する
