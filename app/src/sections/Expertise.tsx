
import { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Server,
  Database,
  Zap,
  Layers,
  ShieldCheck,
  Network,
  Workflow,
  Cpu,
  Cloud,
  Brain,
  Terminal,
  GitBranch,
  Boxes,
  Gauge,
  Lock,
  Globe,
  HardDrive,
} from 'lucide-react';

const expertiseData = [
  {
    id: '01',
    title: 'Full-Stack Development',
    description:
      'Building complete, responsive web applications with modern frontend technologies, robust backend systems, and scalable API integrations.',
    color: 'cyan',
    gradient: 'from-cyan-400 via-blue-400 to-purple-500',
    glow: '#00F0FF',
    skills: [
      { name: 'React.js', icon: Code2 },
      { name: 'TypeScript', icon: Code2 },
      { name: 'JavaScript', icon: Terminal },
      { name: 'Node.js', icon: Server },
      { name: 'Express.js', icon: Layers },
      { name: 'MERN Stack', icon: Boxes },
      { name: 'Tailwind CSS', icon: Layers },
      { name: 'Redux', icon: Workflow },
      { name: 'REST APIs', icon: Globe },
    ],
  },
  {
    id: '02',
    title: 'Backend & Distributed Systems',
    description:
      'Developing reliable backend architectures, real-time communication systems, and distributed applications designed for performance and scalability.',
    color: 'purple',
    gradient: 'from-purple-500 via-pink-500 to-cyan-400',
    glow: '#BD00FF',
    skills: [
      { name: 'MongoDB', icon: Database },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Redis', icon: Zap },
      { name: 'Apache Kafka', icon: Workflow },
      { name: 'Socket.IO', icon: Network },
      { name: 'WebSockets', icon: Network },
      { name: 'Microservices', icon: Boxes },
      { name: 'Event-Driven Architecture', icon: GitBranch },
      { name: 'JWT & RBAC', icon: ShieldCheck },
    ],
  },
  {
    id: '03',
    title: 'System Design & Architecture',
    description:
      'Understanding architectural principles and engineering scalable applications through thoughtful system design, efficient data management, and performance optimization.',
    color: 'pink',
    gradient: 'from-pink-500 via-purple-500 to-blue-400',
    glow: '#FF4DCE',
    skills: [
      { name: 'System Design', icon: Cpu },
      { name: 'High-Level Design', icon: Layers },
      { name: 'Low-Level Design', icon: Code2 },
      { name: 'API Design', icon: Globe },
      { name: 'Database Design', icon: Database },
      { name: 'Scalable Architecture', icon: Network },
      { name: 'Caching Strategies', icon: Zap },
      { name: 'Load Balancing', icon: Workflow },
      { name: 'Performance Optimization', icon: Gauge },
    ],
  },
  {
    id: '04',
    title: 'AI & Cloud Engineering',
    description:
      'Exploring AI-powered application development, cloud infrastructure, containerization, and modern deployment workflows for production-ready applications.',
    color: 'blue',
    gradient: 'from-blue-400 via-cyan-400 to-purple-500',
    glow: '#399CFF',
    skills: [
      { name: 'AI Integration', icon: Brain },
      { name: 'LLM Integration', icon: Cpu },
      { name: 'Prompt Engineering', icon: Terminal },
      { name: 'RAG', icon: Database },
      { name: 'LangChain', icon: Workflow },
      { name: 'Docker', icon: Boxes },
      { name: 'AWS', icon: Cloud },
      { name: 'Kubernetes', icon: Network },
      { name: 'CI/CD', icon: GitBranch },
    ],
  },
];

const orbThemes = {
  cyan: {
    gradient: 'from-cyan-400 via-blue-400 to-purple-500',
    text: 'text-cyan-400',
    glow: '#00F0FF',
  },
  purple: {
    gradient: 'from-purple-500 via-pink-500 to-cyan-400',
    text: 'text-purple-400',
    glow: '#BD00FF',
  },
  pink: {
    gradient: 'from-pink-500 via-purple-500 to-blue-400',
    text: 'text-pink-400',
    glow: '#FF4DCE',
  },
  blue: {
    gradient: 'from-blue-400 via-cyan-400 to-purple-500',
    text: 'text-blue-400',
    glow: '#399CFF',
  },
};

type OrbColor = keyof typeof orbThemes;

function Orb({
  color,
  number,
  isHovered,
}: {
  color: OrbColor;
  number: string;
  isHovered: boolean;
}) {
  const theme = orbThemes[color];

  return (
    <div
      className={`relative w-36 h-36 sm:w-48 sm:h-48 transition-transform duration-700 ${
        isHovered ? 'scale-110' : 'scale-100'
      }`}
    >
      {/* Outer Glow */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-30 animate-pulse"
        style={{ backgroundColor: theme.glow }}
      />

      {/* Rotating Orb */}
      <div
        className={`absolute inset-2 rounded-full bg-gradient-to-br ${theme.gradient} animate-spin-slow`}
        style={{
          boxShadow: isHovered
            ? `0 0 60px ${theme.glow}, 0 0 120px ${theme.glow}66`
            : `0 0 30px ${theme.glow}66`,
          transition: 'box-shadow 0.7s ease',
        }}
      >
        {/* Inner Core */}
        <div className="absolute inset-4 rounded-full bg-black/90 backdrop-blur-sm flex items-center justify-center border border-white/10">
          <span
            className={`font-display text-5xl sm:text-6xl font-bold ${theme.text}`}
            style={{ textShadow: `0 0 25px ${theme.glow}` }}
          >
            {number}
          </span>
        </div>
      </div>

      {/* Orbiting Particles */}
      {[0, 120, 240].map((angle, index) => (
        <div
          key={angle}
          className="absolute w-2.5 h-2.5 rounded-full"
          style={{
            top: '50%',
            left: '50%',
            backgroundColor: theme.glow,
            transform: `rotate(${angle}deg) translateX(${
              isHovered ? 90 : 78
            }px)`,
            transition: 'transform 0.7s ease',
            boxShadow: `0 0 12px ${theme.glow}`,
            animation: `pulse ${1.5 + index * 0.3}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Ambient Background Lights */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-cyan-400/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-pink-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="font-mono text-purple-400 text-sm tracking-widest mb-4 block">
            &lt;Skills /&gt;
          </span>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            MY <span className="gradient-text">EXPERTISE</span>
          </h2>

          <p className="font-body text-white/60 max-w-xl mx-auto">
            Technologies, engineering practices, and tools I use to build
            scalable digital experiences.
          </p>

          <div className="flex items-center justify-center gap-3 mt-7">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-cyan-400" />
            <span className="font-mono text-xs text-white/40 tracking-widest">
              04 CORE DOMAINS
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-400" />
          </div>
        </div>

        {/* Expertise Cards */}
        <div className="space-y-24 sm:space-y-32">
          {expertiseData.map((item, index) => (
            <div
              key={item.id}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Orb */}
              <div
                className={`flex justify-center items-center min-h-[200px] sm:min-h-[250px] ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <Orb
                  color={item.color as OrbColor}
                  number={item.id}
                  isHovered={hoveredIndex === index}
                />
              </div>

              {/* Content */}
              <div
                className={`w-full ${
                  index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''
                }`}
              >
                {/* Number & Decorative Line */}
                <div
                  className={`flex items-center gap-4 mb-6 ${
                    index % 2 === 1 ? 'lg:justify-end' : ''
                  }`}
                >
                  <span
                    className="font-display text-6xl sm:text-7xl font-bold"
                    style={{
                      color: item.glow,
                      opacity: 0.22,
                    }}
                  >
                    {item.id}
                  </span>

                  <div
                    className={`h-px flex-1 max-w-[100px] ${
                      index % 2 === 1
                        ? 'bg-gradient-to-l'
                        : 'bg-gradient-to-r'
                    }`}
                    style={{
                      backgroundImage: `linear-gradient(to ${
                        index % 2 === 1 ? 'left' : 'right'
                      }, transparent, ${item.glow})`,
                    }}
                  />
                </div>

                {/* Category Title */}
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className={`font-body text-white/60 leading-relaxed mb-8 max-w-2xl ${
                    index % 2 === 1 ? 'lg:ml-auto' : ''
                  }`}
                >
                  {item.description}
                </p>

                {/* Skills Grid */}
                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 gap-3 ${
                    index % 2 === 1 ? 'lg:ml-auto' : ''
                  }`}
                >
                  {item.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-2 p-3 rounded-lg glass border border-white/5 hover:border-white/30 hover:bg-white/5 transition-all duration-300 cursor-default"
                      >
                        <SkillIcon
                          size={18}
                          className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                          style={{ color: item.glow }}
                        />

                        <span className="font-mono text-xs sm:text-sm text-white/80 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-28 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-cyan-400" />

            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_15px_#00F0FF]" />

            <div className="w-24 h-px bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500" />

            <div className="w-3 h-3 rounded-full bg-pink-500 animate-pulse shadow-[0_0_15px_#FF4DCE]" />

            <div className="w-16 h-px bg-gradient-to-l from-transparent to-pink-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
