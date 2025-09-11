/** @type {import('next').NextConfig} */
const isProd = process.env.VERCEL_ENV === "production"

const nextConfig = {
  basePath: isProd ? '/portfolio' : '',      // 本番だけリポジトリ名を追加
  assetPrefix: isProd ? '/portfolio/' : '',  // 本番だけプレフィックス
  reactStrictMode: true,
}

module.exports = nextConfig
