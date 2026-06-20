import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: 'Conoce más sobre mi experiencia y habilidades como desarrollador.',
};

export default function AboutPage() {
  return (
    <section className="pt-24 pb-10 max-w-5xl mx-auto">
      <h1 className="section-title">Sobre Mí</h1>
      
      <div className="flex flex-col md:flex-row gap-12 items-start mt-10">
        <div className="w-full md:w-1/3 flex flex-col items-center">
          <div className="relative w-64 h-64 md:w-full md:h-80 rounded-2xl overflow-hidden mb-6 border border-white/10 shadow-2xl">
            <Image
              src={personalInfo.avatar}
              alt={`Foto de ${personalInfo.name}`}
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 768px) 256px, 33vw"
            />
          </div>
        </div>
        
        <div className="w-full md:w-2/3 flex flex-col">
          <h2 className="text-3xl font-semibold text-white mb-2">{personalInfo.name}</h2>
          <h3 className="text-xl text-cyan-400 mb-6">{personalInfo.title}</h3>
          
          <div className="text-gray-300 text-lg leading-relaxed space-y-4 mb-8">
            <p>
              ¡Hola! Soy un profesional apasionado por la tecnología, {personalInfo.description.toLowerCase()}
            </p>
            <p>
              Mi enfoque principal es la creación de soluciones eficientes, escalables y seguras, combinando buenas prácticas de desarrollo con las últimas herramientas del ecosistema DevOps y Cloud.
            </p>
            <p>
              Fuera del trabajo, disfruto explorar nuevas tecnologías, contribuir a proyectos open-source y compartir conocimiento con la comunidad.
            </p>
          </div>
          
          <div className="glass-card p-6 border-l-4 border-l-cyan-500 rounded-r-xl">
            <h4 className="text-white font-medium text-lg mb-4">Habilidades Técnicas Destacadas</h4>
            <div className="flex flex-wrap gap-2">
              {['Docker', 'Kubernetes', 'AWS', 'Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Kotlin', 'CI/CD', 'Terraform'].map(skill => (
                <span key={skill} className="bg-white/10 px-3 py-1 rounded text-sm text-gray-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
