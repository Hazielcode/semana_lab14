import { Metadata } from 'next';
import { Mail, FileText } from 'lucide-react';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Ponte en contacto conmigo para oportunidades en roles de Arquitectura Cloud, Infraestructura o DevOps.',
};

export default function ContactPage() {
  const networks = [
    { 
      name: 'GitHub', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.1-.34 6.33-1.53 6.33-6.98 0-1.5-.5-2.7-1.3-3.6.1-.3.6-1.7-.1-3.5 0 0-1-.3-3.3 1.2a11.5 11.5 0 0 0-6 0C7.3 1.5 6.3 1.8 6.3 1.8c-.7 1.8-.2 3.2-.1 3.5-.8.9-1.3 2.1-1.3 3.6 0 5.4 3.2 6.6 6.3 7A4.8 4.8 0 0 0 8 18v4"></path></svg>, 
      url: personalInfo.github 
    },
    { 
      name: 'LinkedIn', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>, 
      url: personalInfo.linkedin 
    },
    { 
      name: 'Instagram', 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>, 
      url: 'https://www.instagram.com/hazziel_cold/?hl=es' 
    },
    { 
      name: 'Email', 
      icon: <Mail size={20} />, 
      url: `mailto:${personalInfo.email}` 
    },
    { 
      name: 'Descargar CV', 
      icon: <FileText size={20} />, 
      url: personalInfo.linkedin 
    }
  ];

  return (
    <section className="pt-24 pb-10 max-w-4xl mx-auto min-h-[70vh]">
      <h1 className="section-title">Conecta Conmigo</h1>
      
      <p className="text-gray-400 mb-10 text-xl leading-relaxed max-w-2xl">
        Actualmente abierto a nuevas oportunidades en roles de Arquitectura Cloud, Infraestructura o DevOps.
        ¡No dudes en escribirme si tienes un proyecto en mente o simplemente quieres saludar!
      </p>

      <div className="flex gap-4 flex-wrap">
        {networks.map((net, i) => (
          <a 
            key={i} 
            href={net.url} 
            target="_blank" 
            rel="noreferrer"
            className="glass-card flex items-center gap-3 py-3 px-6 text-gray-200 hover:text-white hover:border-cyan-500/50 transition-all duration-300"
          >
            {net.icon} 
            <span className="font-medium">{net.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
