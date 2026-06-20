import { Project, PersonalInfo } from '@/types';

export const projects: Project[] = [
  {
    slug: 'spineband-iot-mobile',
    title: 'SpineBand (IoT & Mobile)',
    description: 'Sistema avanzado de monitorización postural. Construido en Kotlin con integración de hardware embebido ESP32. Utiliza sensores giroscópicos MPU6050 para procesar y transmitir telemetría en tiempo real.',
    image: '/spineband-logo.png',
    technologies: ['Kotlin', 'ESP32', 'MPU6050', 'C++', 'IoT'],
    githubUrl: 'https://github.com/Hazielcode/SpineBand',
    featured: true,
  },
  {
    slug: 'tecminer-gestion-minera',
    title: 'TecMiner - Gestión Minera Integral',
    description: 'Plataforma ERP Minera de arquitectura distribuida con App Móvil nativa. Gestor completo de zonas de extracción, producción, mantenimiento y análisis, con 60+ endpoints y 9 módulos backend.',
    image: '/tecminer-logo.png',
    technologies: ['Django REST', 'React', 'Kotlin', 'Python', 'MySQL', 'Spring Boot'],
    githubUrl: 'https://github.com/Tecsupsoft/2025-2-4c24-pi-pi_5a.git',
    featured: true,
  },
  {
    slug: 'hospital-system',
    title: 'HospitalSystem',
    description: 'Sistema de gestión hospitalaria moderno y escalable. Administra pacientes, médicos, citas y especialidades. Desarrollado con arquitectura MVC, integra base de datos NoSQL y vistas dinámicas para optimizar el flujo de trabajo médico diario.',
    image: '/nomercy-system.png',
    technologies: ['Java 17', 'Spring Boot', 'MongoDB', 'Thymeleaf', 'Bootstrap 5', 'Gradle'],
    githubUrl: 'https://github.com/Hazielcode/NOMERCY-SYSTEM',
    featured: true,
  },
  {
    slug: 'ecommerce-platform',
    title: 'E-commerce Platform',
    description: 'Plataforma de comercio electrónico con Next.js, Stripe y PostgreSQL',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/usuario/ecommerce',
    featured: true,
  },
  {
    slug: 'task-manager',
    title: 'Task Manager App',
    description: 'Aplicación de gestión de tareas con autenticación y tiempo real',
    image: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    demoUrl: 'https://tasks.example.com',
    githubUrl: 'https://github.com/usuario/task-manager',
    featured: true,
  },
  {
    slug: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'Dashboard interactivo del clima con gráficos y pronósticos',
    image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2106&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    technologies: ['Next.js', 'Chart.js', 'OpenWeather API'],
    githubUrl: 'https://github.com/usuario/weather-app',
    featured: false,
  }
];

export const personalInfo: PersonalInfo = {
  name: 'Samir Haziel',
  title: 'Cloud & DevOps Engineer',
  description: 'Especializado en la orquestación de contenedores y automatización mediante Infraestructura como Código (IaC). Construyendo plataformas resilientes, seguras y monitorizadas de extremo a extremo.',
  email: 'samir.haziel@example.com',
  github: 'https://github.com/Hazielcode',
  linkedin: 'https://linkedin.com/in/samirhaziel',
  siteUrl: 'https://samirhaziel-portfolio.com',
  avatar: 'https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};
