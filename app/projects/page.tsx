import { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Proyectos Personales',
  description: 'Explora mis proyectos más recientes como Desarrollador Cloud & DevOps.',
};

export default function ProjectsPage() {
  return (
    <section className="pt-24 pb-10">
      <h1 className="section-title">Proyectos Personales</h1>
      
      <div className="flex flex-col gap-8 mt-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
