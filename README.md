## Documentation Scripts

The following scripts are available for managing the documentation using VitePress:

- **`docs:dev`**: Starts a local development server for the documentation.
    ```bash
    npm run docs:dev
    ```
    Or with yarn:
    ```bash
    yarn docs:dev
    ```

- **`docs:build`**: Builds the documentation for production.
    ```bash
    npm run docs:build
    ```
    Or with yarn:
    ```bash
    yarn docs:build
    ```

- **`docs:preview`**: Previews the production build of the documentation.
    ```bash
    npm run docs:preview
    ```
    Or with yarn:
    ```bash
    yarn docs:preview
    ```

## 機能別ヘルプ（docs/help/, docs/en/help/）

kinToys 拡張のヘルプモードから開かれるページです。機能 1 つにつき 1 ページで、日本語は `/help/<機能ID>`、英語は `/en/help/<機能ID>` です。

- 拡張がこの URL を直接開くので、ファイル名（機能ID）は変えないでください。機能ID は拡張側の `src/lib/help_mode.ts` の `HELP_FEATURES` と対応しています。
- ページの先頭のタイトルと概要は、拡張の吹き出しの文言（`_locales` の `help_<機能ID>_title` / `help_<機能ID>_summary`）と同じにしています。
- 機能を追加するときは、日本語と英語のページを作り、`docs/.vitepress/config.mts` の `helpSidebarJa` / `helpSidebarEn` と各言語の目次（`index.md`）に追加します。

## ホスティング

https://kintoys.app は Cloudflare で配信しています（以前の AWS Amplify / GitHub Pages は使っていません）。ビルド結果の `docs/.vitepress/dist` もコミットしています。
