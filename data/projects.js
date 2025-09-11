export const projects = [
  {
    id: "portfolia",
    title: "ポートフォリオサイト",
    description: "Next.js & TailwindCSSで作成したポートフォリオサイト。",
    github: "https://github.com/sugimite/portfolio",
    detail: "現在ご覧いただいているポートフォリオサイトです。トップページ・About・Skills・Projects・Contactの各セクションを作成しています。Contactでは、AmazonSESを利用。",
    image: "/portfolio.png",
    screenshots: [
      "/portfolio1.png",
      "/portfolio2.png"]
  },
  {
    id: "attendance-app",
    title: "塾向け入退室・成績管理アプリ",
    description: "Railsで作成した個人開発アプリ。設計からデプロイまで担当。",
    details: [
      "入退室管理機能：生徒の入退室を記録、保護者ページで確認可能",
      "成績管理機能：科目ごとの成績入力・集計・グラフ化",
      "宿題管理機能：課題の登録・提出状況確認",
      "メッセージ機能：保護者と講師間で連絡可能",
      "勉強時間管理機能：塾内勉強時間を集計しグラフ化",
      "お知らせ機能：保護者が塾からのお知らせを閲覧可能"
    ],
    image: "/attendance_dashboard.png",  // メイン画面
    screenshots: [
      "/screenshot1.png",
      "/screenshot2.png"
    ]
  },
  {
    id: "stock",
    title: "HPひな型コードストックアプリ",
    description: "Rails + ActiveRecordを使用した個人開発アプリ",
    detail: "HTMLとTailwind CSSで作成したコード断片を、サムネイル付きで登録・管理できるアプリ。タイトル・サムネイル・日付を一覧表示し、プレビューやコード閲覧ページにリンク可能。",
    image: "/hp.main.png"
  },
  {
    id: "message",
    title: "リアルタイムメッセージ送受信アプリ",
    description: "Rails + WebSocketで作成した個人開発アプリ",
    detail: "送信したメッセージが受信側にページ更新なしで即座に反映されます。",
    image: "/message.png",
    screenshots: ["/message1.png"]
  }
]
