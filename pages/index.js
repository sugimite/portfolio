import Hero from '../components/Hero'
import AboutMe from '../components/AboutMe'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import Skills from "../components/Skills";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* ヒーローセクション */}
      <Hero />

      <main className="p-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <AboutMe />

          <Skills />

        {/* プロジェクトカード一覧 */}
          <section id="projects" className="mt-12">
            <h2 className="text-2xl font-semibold mb-6">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
