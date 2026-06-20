import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass-card flex flex-col md:flex-row gap-10 items-center relative overflow-hidden p-8 group">
      <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center items-center bg-white/5 rounded-xl p-8 border border-white/5">
        {project.image.startsWith('/') || project.image.startsWith('http') ? (
          <Image
            src={project.image}
            alt={`Logo de ${project.title}`}
            width={350}
            height={180}
            loading="lazy"
            className="w-full h-auto max-h-[180px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
      </div>

      <div className="flex flex-col w-full md:w-2/3">
        <div className="flex justify-between items-center mb-4">
          <Link href={`/projects/${project.slug}`}>
            <h3 className="text-3xl font-semibold text-white hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
          </Link>
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-400 hover:text-white transition-colors"
            title="Ver Código en GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.1-.34 6.33-1.53 6.33-6.98 0-1.5-.5-2.7-1.3-3.6.1-.3.6-1.7-.1-3.5 0 0-1-.3-3.3 1.2a11.5 11.5 0 0 0-6 0C7.3 1.5 6.3 1.8 6.3 1.8c-.7 1.8-.2 3.2-.1 3.5-.8.9-1.3 2.1-1.3 3.6 0 5.4 3.2 6.6 6.3 7A4.8 4.8 0 0 0 8 18v4"></path>
            </svg>
          </a>
        </div>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mt-auto">
          {project.technologies.map((tech) => (
            <span 
              key={tech} 
              className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
