import { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
    };
  }

  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${personalInfo.name}`,
      description: project.description,
      images: [project.image, ...previousImages],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pt-24 pb-10 max-w-4xl mx-auto">
      <Link 
        href="/projects" 
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        Volver a Proyectos
      </Link>

      <div className="glass-card flex flex-col items-center">
        {project.image.startsWith('/') || project.image.startsWith('http') ? (
          <div className="relative w-full max-w-2xl h-64 md:h-96 mb-10 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-8">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-contain p-4 drop-shadow-2xl"
              priority
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        ) : null}

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">
          {project.title}
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {project.technologies.map((tech) => (
            <span 
              key={tech} 
              className="px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm font-medium text-white shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="text-lg text-gray-300 leading-relaxed max-w-3xl text-center mb-10">
          <p>{project.description}</p>
        </div>

        <div className="flex gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
          >
            Ver Código en GitHub
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-cyan-600/20 text-cyan-400 font-semibold rounded-lg border border-cyan-500/30 hover:bg-cyan-600/30 transition-colors shadow-lg shadow-cyan-900/20"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
