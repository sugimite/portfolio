import { FaReact, FaDocker, FaGithub, FaAws } from "react-icons/fa";
import { SiRubyonrails, SiPostgresql, SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "Ruby on Rails", level: 5, icon: <SiRubyonrails className="text-red-600 text-4xl" /> },
    { name: "PostgreSQL", level: 4, icon: <SiPostgresql className="text-blue-600 text-4xl" /> },
    { name: "Docker", level: 4, icon: <FaDocker className="text-sky-500 text-4xl" /> },
    { name: "React (学習中)", level: 2, icon: <FaReact className="text-cyan-400 text-4xl" /> },
    { name: "Tailwind CSS", level: 3, icon: <SiTailwindcss className="text-teal-400 text-4xl" /> },
    { name: "Git / GitHub", level: 4, icon: <FaGithub className="text-gray-700 text-4xl" /> },
    { name: "AWS (学習中)", level: 1, icon: <FaAws className="text-orange-500 text-4xl" /> },
  ];

  return (
    <section id="skills" className="my-16 max-w-5xl mx-auto px-4">
      <h2 className="text-2xl font-semibold mb-6">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="p-6 rounded-lg shadow-lg bg-white flex flex-col items-center">
            {skill.icon}
            <h3 className="mt-4 font-medium">{skill.name}</h3>
            {/* レベル表示（★マーク） */}
            <div className="mt-2 flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < skill.level ? "text-yellow-400" : "text-gray-300"}>
                  ★
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
