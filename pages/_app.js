import "../styles/globals.css"

function MyApp({ Component, pageProps }) {
  return (
    <>
      {/* ナビゲーションバー */}
      <nav className="fixed top-0 left-0 w-full bg-gray-800 text-white p-4 shadow-md z-50">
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

      {/* 各ページのコンテンツに余白を追加 */}
      <main className="pt-16">
        <Component {...pageProps} />
      </main>
    </>
  )
}

export default MyApp
