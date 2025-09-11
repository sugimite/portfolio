/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",  // 静的HTMLを生成
  images: {
    unoptimized: true, // 画像最適化を無効化
  },
  basePath: "/portfolio", // 例: /portfolio
  assetPrefix: "/portfolio/",
}

module.exports = nextConfig
