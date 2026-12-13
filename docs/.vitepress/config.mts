import { defineConfig } from 'vitepress'

// 機能別ヘルプ（docs/help/ と docs/en/help/）のサイドバー。
// kinToys 拡張のヘルプモードが /help/<機能ID>（日本語）と /en/help/<機能ID>（英語）を開くので、ファイル名は変えないこと。
const helpSidebarJa = [
  { text: '機能別ヘルプ', link: '/help/' },
  {
    text: 'コピーする',
    items: [
      { text: 'クリックコピー', link: '/help/quick-copy' },
      { text: 'コピー取得（Grab Copy）', link: '/help/grab-copy' },
      { text: '区切り文字（csv / tsv）', link: '/help/delimiter' },
      { text: 'レコード単位の書式', link: '/help/record-format' },
      { text: 'テンプレート', link: '/help/template' },
      { text: '画像コピー', link: '/help/image-copy' },
      { text: 'シンプルURLをコピー', link: '/help/simple-url' },
    ]
  },
  {
    text: '貼り付ける',
    items: [
      { text: 'レコードJSONの貼り付け', link: '/help/record-json-paste' },
      { text: 'サブテーブルインポーター', link: '/help/subtable-importer' },
    ]
  },
  {
    text: '設定をコピー＆ペーストする',
    items: [
      { text: 'フィールド設定のコピー／ペースト', link: '/help/field-setting-copy' },
      { text: '絞り込み条件のコピー／ペースト', link: '/help/filter-copy' },
      { text: 'プラグイン設定のエクスポート／インポート', link: '/help/plugin-config' },
    ]
  },
  {
    text: '表示と動作',
    items: [
      { text: '一覧の改行表示', link: '/help/linebreak' },
      { text: 'kinToys のオン／オフ', link: '/help/toggle' },
    ]
  },
]

const helpSidebarEn = [
  { text: 'Help by feature', link: '/en/help/' },
  {
    text: 'Copy',
    items: [
      { text: 'Click to copy', link: '/en/help/quick-copy' },
      { text: 'Grab Copy', link: '/en/help/grab-copy' },
      { text: 'Delimiter (csv / tsv)', link: '/en/help/delimiter' },
      { text: 'Record format', link: '/en/help/record-format' },
      { text: 'Templates', link: '/en/help/template' },
      { text: 'Image copy', link: '/en/help/image-copy' },
      { text: 'Copy simple URL', link: '/en/help/simple-url' },
    ]
  },
  {
    text: 'Paste',
    items: [
      { text: 'Paste record JSON', link: '/en/help/record-json-paste' },
      { text: 'Subtable importer', link: '/en/help/subtable-importer' },
    ]
  },
  {
    text: 'Copy and paste settings',
    items: [
      { text: 'Copy / paste field settings', link: '/en/help/field-setting-copy' },
      { text: 'Copy / paste filter conditions', link: '/en/help/filter-copy' },
      { text: 'Export / import plug-in settings', link: '/en/help/plugin-config' },
    ]
  },
  {
    text: 'Display and behavior',
    items: [
      { text: 'Line breaks in the list view', link: '/en/help/linebreak' },
      { text: 'kinToys on / off', link: '/en/help/toggle' },
    ]
  },
]

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "kinToys",
  description: "Keep Integrating New Toys",
  // 拡張子なしのURL（/help/quick-copy）に統一する。アクセス解析でページが .html 付きと二重に数えられないようにするため
  cleanUrls: true,
  locales: {
    root: {
      label: '日本語',
      lang: 'ja'
    },
    // 英語はヘルプページのみ
    en: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Help', link: '/en/help/' },
          { text: 'ChromeWebStore', link: 'https://chromewebstore.google.com/detail/kintoys/johmoplafihagepgbceblbhlmacejoee' }
        ],
        sidebar: helpSidebarEn
      }
    }
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'ヘルプ', link: '/help/' },
      { text: 'ChromeWebStore', link: 'https://chromewebstore.google.com/detail/kintoys/johmoplafihagepgbceblbhlmacejoee' }
    ],

    sidebar: [
      {
        text: 'usage',
        items: [
          { text: '使い方', link: '/usage' },
          { text: 'テンプレート記法', link: '/template-examples' },
          { text: 'オプション画面', link: '/option-screen' },
        ]
      },
      ...helpSidebarJa
    ],

    // 英語はヘルプページしか無いので、言語切り替えは同じパスではなく各言語のトップへ移動する
    i18nRouting: false,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/motohasystem/kinToys' }
    ]
  },

  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["meta", { property: "og:image", content: "https://kintoys.app/og.png" }],
    ["meta", { property: "og:site_name", content: "kinToys" }],
    [
      'script',
      { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-1VC62B4WWE' }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-1VC62B4WWE');`
    ]
  ],
})
