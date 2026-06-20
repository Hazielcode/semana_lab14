import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Inicio',
  description: personalInfo.description,
};

export default function Home() {
  return (
    <section className="flex flex-col justify-center min-h-[80vh] mt-10">
      <p className="text-gray-400 text-lg mb-3">Hola, soy</p>
      <h1 className="text-5xl md:text-7xl font-semibold text-white leading-tight mb-4 tracking-tight">
        {personalInfo.name}.
      </h1>
      <h2 className="text-3xl md:text-4xl text-gray-400 font-normal mb-8">
        {personalInfo.title}.
      </h2>
      
      <div className="max-w-2xl text-lg text-gray-300 leading-relaxed mb-12">
        <p className="mb-6">
          {personalInfo.description}
        </p>
        <p className="text-gray-400 text-base">
          Actualmente enfocado en Kubernetes, Docker y optimización en la nube.
        </p>
      </div>
      
      <div className="flex flex-wrap gap-4">
        <Link 
          href="/projects"
          className="px-8 py-3 bg-white/5 border border-white/20 rounded-lg text-white font-medium hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          Proyectos Personales
        </Link>
        <Link 
          href="/about"
          className="px-8 py-3 bg-white/5 border border-white/20 rounded-lg text-white font-medium hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          Sobre Mí
        </Link>
      </div>
    </section>
  );
}
