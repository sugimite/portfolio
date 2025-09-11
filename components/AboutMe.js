import Image from "next/image"

export default function AboutMe() {
  const skills = ["Rails", "Docker","React", "Next.js", "TailwindCSS", "Node.js"]
  const career = [
    {
    year: "2025",
    role: "Full-Stack Developer",
    company: "Personal Project",
    description: "Next.js と TailwindCSS で自作ポートフォリオサイトを構築・公開。",
    link: "https://github.com/sugimite/portfolio"
  },
  { 
    year: "2025", 
    role: "Web Developer", 
    company: "企業案件", 
    description: "Rails で WebSocket を用いたリアルタイム更新のメッセージ送信アプリを開発。設計からデプロイまで担当。"
  },
  { 
    year: "2024", 
    role: "Frontend Engineer", 
    company: "企業案件", 
    description: "Rails で Active Record を用いた HP ひな型コードの管理アプリを開発。設計から実装まで担当。" 
  },
  {
    year: "2024",
    role: "Full-Stack Developer",
    company: "Personal Project",
    description: "Rails で塾向けの多機能アプリを開発。設計からデプロイまで担当。",
    link: "https://github.com/sugimite/school-management-app"
  }
];


  return (
    <section className="my-10 max-w-4xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="w-40 h-40 relative rounded-full overflow-hidden shadow-xl border-4 border-indigo-500">
          <Image 
            src="/prof.jpg" 
            alt="Sugioka Nariaki" 
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="flex-1 space-y-4">
          <p>
            Rails でのアプリ開発、フロントエンドからバックエンドまで幅広く対応。<br />
            大学院でダニの研究に従事した後、技術系企業に勤務。<br />
            その後、塾講師をしながら独学でアプリ開発を学び、複数のアプリを開発に至る。
          </p>

          <p>
            <span className="font-semibold">得意な技術:</span> {skills.join(', ')}
          </p>

          <p>
            <span className="font-semibold">趣味:</span> 読書、旅行、謎解き、映画、漫画
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            {skills.map(skill => (
              <span 
                key={skill} 
                className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 経歴セクション */}
      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-4">Career</h3>
        <ul className="space-y-6 border-l-2 border-indigo-500 pl-6">
          {career.map((job, idx) => (
            <li key={idx} className="relative">
              <span className="absolute -left-3 top-1 w-5 h-5 bg-indigo-500 rounded-full"></span>
              <div className="ml-4">
                <p className="font-semibold">{job.year} - {job.role} @ {job.company}</p>
                <p className="text-gray-600">{job.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
