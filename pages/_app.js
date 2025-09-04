// pages/_app.js
import '../styles/globals.css'  // TailwindCSS が読み込まれている前提

function MyApp({ Component, pageProps }) {
  return (
    <>
      {/* ナビゲーションバー */}
      <nav className="bg-gray-800 text-white p-4">
        <ul className="flex space-x-6">
          <li>
            <a href="/" className="hover:underline">
              Home
            </a>
          </li>
          <li>
            <a href="/#skills" className="hover:underline">
              Skills
            </a>
          </li>
          <li>
            <a href="/#projects" className="hover:underline">
              Projects
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:underline">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* 各ページのコンテンツ */}
      <Component {...pageProps} />
    </>
  )
}

export default MyApp

