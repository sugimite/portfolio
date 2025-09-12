import Image from "next/image"
import { useRouter } from "next/router"
import { projects } from "../../data/projects"

export default function ProjectDetail() {
  const router = useRouter()
  const { id } = router.query

  const project = projects.find(p => p.id === id)
  if (!project) return <p className="p-8">Loading...</p>

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* タイトル */}
      <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
      <p className="text-gray-600 mb-6">{project.description}</p>

      {/* 詳細（共通レンダラーを使用） */}
      {renderDetails(project.details, project.detail)}

      {/* メイン画像 */}
      {project.image && (
        <div className="mb-8">
          <Image
            src={project.image}
            alt="メイン画面"
            width={1000}
            height={600}
            className="rounded-lg shadow-lg"
          />
        </div>
      )}

      {/* スクリーンショット */}
      {project.screenshots?.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {project.screenshots.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt={`スクリーンショット${index + 1}`}
              width={600}
              height={400}
              className="rounded-lg shadow-md"
            />
          ))}
        </div>
      )}

      {/* 技術スタック */}
      {project.techStack?.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mb-4">使用技術</h2>
          <ul className="list-disc list-inside space-y-2 mb-8">
            {project.techStack.map((tech, idx) => (
              <li key={idx}>{tech}</li>
            ))}
          </ul>
        </>
      )}

      {/* GitHubリンク */}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-gray-800 text-white rounded-lg shadow hover:bg-gray-700"
        >
          GitHubで見る
        </a>
      )}
    </div>
  )
}

/**
 * 共通レンダラー関数
 * - details が配列ならそのままリスト表示
 * - details がオブジェクトなら key ごとに見出し＋リスト表示
 * - details がない場合は detail（文字列）を表示
 */
function renderDetails(details, fallbackDetail) {
  if (!details && !fallbackDetail) return null

  if (Array.isArray(details)) {
    return (
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">詳細</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          {details.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    )
  }

  if (details && typeof details === "object") {
    return (
      <div className="mb-6">
        {Object.entries(details).map(([role, items]) => (
          <div key={role} className="mb-4">
            <h2 className="text-2xl font-semibold mb-2">
              {roleLabel(role)}
            </h2>
            <ul className="list-disc list-outside text-gray-700 space-y-1">
              {items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  }

  if (fallbackDetail) {
    return (
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">詳細</h2>
        <p className="text-gray-700">{fallbackDetail}</p>
      </div>
    )
  }

  return null
}

function roleLabel(role) {
  const map = {
    admin: "管理者用機能",
    parent: "保護者用機能",
    sender: "送信側機能",
    receiver: "受信側機能",
  }
  return map[role] || role
}
