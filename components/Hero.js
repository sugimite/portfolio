// components/Hero.js
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-700 via-purple-600 to-pink-400 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center">
      {/* 左側テキスト */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 text-center md:text-left"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          I'm<br />
          <span className="text-white">Sugioka Nariaki</span> 
        </h1>
        <p className="mt-6 text-lg text-gray-700">
          Web Developer / Software Engineer <br /> 
          ruby on railsによるアプリケーション開発をしています。 
        </p>

        <div className="mt-8 flex justify-center md:justify-start space-x-4">
          <a
            href="\#projects"
            className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition"
          >
            プロジェクトを見る
          </a>
          <a
            href="/contact"
            className="px-6 py-3 bg-white text-indigo-600 border border-indigo-600 rounded-full hover:bg-indigo-50 transition"
          >
            お問い合わせ
          </a>
        </div>
      </motion.div>

      {/* 右側イラスト / 写真 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white">
          <Image
            src="/prof.jpg" // public フォルダに profile.jpg を置いてください
            alt="Sugioka Nariaki"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
      </motion.div>
    </section>
  );
}
