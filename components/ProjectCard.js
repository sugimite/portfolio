import Link from 'next/link';

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="border rounded-lg shadow-lg p-4 hover:shadow-xl cursor-pointer">
        <img src={project.image} alt={project.title} className="rounded-md mb-2" />
        <h3 className="font-bold text-lg">{project.title}</h3>
        <p className="text-gray-600">{project.description}</p>
      </div>
    </Link>
  );
}
