
import { useEffect, useRef, useState } from 'react';
import { Code2, Server, Database, Zap, Layers, Brain, Workflow, Network, Cloud, ShieldCheck } from 'lucide-react';

const expertiseData = [
  {
    id: '01',
    title: 'Full-Stack Development',
    description:
      'Building end-to-end web applications with responsive interfaces, secure backend APIs, database integrations and maintainable architecture.',
    skills: [
      { name: 'React', icon: Code2 },
      { name: 'TypeScript', icon: Code2 },
      { name: 'JavaScript', icon: Code2 },
      { name: 'Node.js', icon: Server },
      { name: 'Express.js', icon: Server },
      { name: 'MERN Stack', icon: Layers },
      { name: 'Tailwind CSS', icon: Layers },
      { name: 'Redux', icon: Database },
      { name: 'REST APIs', icon: Workflow },
      { name: 'JWT & RBAC', icon: ShieldCheck },
    ],
    color: 'cyan',
    gradient: 'from-cyan to-blue-500',
  },
  {
    id: '02',
    title: 'Backend & Distributed Systems',
    description:
      'Building backend-heavy applications with real-time communication, event-driven architecture, microservices and scalable data systems.',
    skills: [
      { name: 'Kafka', icon: Zap },
      { name: 'Redis', icon: Database },
      { name: 'MongoDB', icon: Database },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Socket.IO', icon: Zap },
      { name: 'WebSockets', icon: Zap },
      { name: 'Docker', icon: Server },
      { name: 'Microservices', icon: Server },
      { name: 'Event-Driven Architecture', icon: Workflow },
      { name: 'Distributed Systems', icon: Network },
    ],
    color: 'purple',
    gradient: 'from-purple to-pink',
  },
  {
    id: '03',
    title: 'System Design & Architecture',
    description:
      'Exploring how to design reliable, maintainable and scalable software systems by understanding architectural trade-offs and engineering fundamentals.',
    skills: [
      { name: 'System Design', icon: Layers },
      { name: 'High-Level Design', icon: Workflow },
      { name: 'Low-Level Design', icon: Code2 },
      { name: 'API Design', icon: Server },
      { name: 'Database Design', icon: Database },
      { name: 'Scalability', icon: Network },
      { name: 'Caching', icon: Zap },
      { name: 'Load Balancing', icon: Network },
    ],
    color: 'cyan',
    gradient: 'from-cyan to-blue-500',
  },
  {
    id: '04',
    title: 'AI Engineering — Currently Exploring',
    description:
      'Learning to build AI-powered applications using retrieval-augmented generation, LLM orchestration and modern AI application frameworks.',
    skills: [
      { name: 'RAG', icon: Brain },
      { name: 'LangChain', icon: Workflow },
      { name: 'LangGraph', icon: Workflow },
      { name: 'LLM Integration', icon: Brain },
      { name: 'AI API Integration', icon: Code2 },
      { name: 'Prompt Engineering', icon: Zap },
    ],
    color: 'purple',
    gradient: 'from-purple to-pink',
  },
];

const colorStyles = {
  cyan: {
    glow: 'bg-cyan',
    text: 'text-cyan',
    border: 'border-cyan/20',
    hoverBorder: 'hover:border-cyan/50',
    badge: 'text-cyan/20',
    line: 'from-cyan',
    shadow: '#00F0FF',
    gradient: 'from-cyan via-blue-400 to-purple',
  },
  purple: {
    glow: 'bg-purple',
    text: 'text-purple',
    border: 'border-purple/20',
    hoverBorder: 'hover:border-purple/50',
    badge: 'text-purple/20',
    line: 'from-purple',
    shadow: '#BD00FF',
    gradient: 'from-purple via-pink to-cyan',
  },
};

function Orb({
  color,
  id,
  isHovered,
}: {
  color: 'cyan' | 'purple';
  id: string;
  isHovered: boolean;
}) {
  const styles = colorStyles[color];

  return (
    <div
      className={`relative w-32 h-32 sm:w-48 sm:h-48 rounded-full transition-all duration-700 ${
        isHovered ? 'scale-110' : 'scale-100'
      }`}
    >
      <div
        className={`absolute inset-0 rounded-full ${styles.glow} opacity-30 blur-3xl animate-pulse-glow`}
      />

      <div
        className={`absolute inset-2 rounded-full bg-gradient-to-br ${styles.gradient} animate-spin-slow`}
        style={{
          boxShadow: isHovered
            ? `0 0 60px ${styles.shadow}, 0 0 120px ${styles.shadow}40`
            : `0 0 30px ${styles.shadow}60`,
        }}
      >
        <div className="absolute inset-4 rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center">
          <span className={`font-display text-4xl sm:text-6xl font-bold ${styles.text}`}>
            {id}
          </span>
        </div>
      </div>

      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 rounded-full ${styles.glow}`}
          style={{
            top: '50%',
            left: '50%',
            transform: `rotate(${i * 120}deg) translateX(${
              isHovered ? 80 : 70
            }px)`,
            transition: 'transform 0.7s ease-out',
            boxShadow: `0 0 10px ${styles.shadow}`,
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
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid opacity-30" />

      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-cyan/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-purple/5 blur-3xl" />

      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="font-mono text-purple text-sm tracking-widest mb-4 block">
            &lt;Skills /&gt;
          </span>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            MY <span className="gradient-text">EXPERTISE</span>
          </h2>

          <p className="font-body text-white/60 max-w-xl mx-auto">
            Engineering skills, technologies and concepts I use to build
            scalable software systems.
          </p>
        </div>

        <div className="space-y-24">
          {expertiseData.map((item, index) => {
            const styles = colorStyles[item.color as keyof typeof colorStyles];

            return (
              <div
                key={item.id}
                className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`flex justify-center ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <Orb
                    color={item.color as 'cyan' | 'purple'}
                    id={item.id}
                    isHovered={hoveredIndex === index}
                  />
                </div>

                <div
                  className={`min-w-0 ${
                    index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''
                  }`}
                >
                  <div
                    className={`flex items-center gap-4 mb-6 ${
                      index % 2 === 1 ? 'lg:justify-end' : ''
                    }`}
                  >
                    <span
                      className={`font-display text-6xl sm:text-7xl font-bold ${styles.badge}`}
                    >
                      {item.id}
                    </span>

                    <div
                      className={`h-px flex-1 max-w-[100px] bg-gradient-to-r ${styles.line} to-transparent`}
                    />
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                    {item.title}
                  </h3>

                  <p className="font-body text-white/60 mb-8 leading-relaxed">
                    {item.description}
                  </p>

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
                          className={`group min-w-0 flex items-center gap-2 p-3 rounded-lg glass ${styles.border} ${styles.hoverBorder} transition-all duration-300 cursor-default`}
                        >
                          <SkillIcon
                            size={18}
                            className={`${styles.text} shrink-0 group-hover:scale-110 transition-transform`}
                          />

                          <span className="font-mono text-xs sm:text-sm text-white/80 group-hover:text-white transition-colors break-words">
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-cyan" />
            <div className="w-3 h-3 rounded-full bg-cyan animate-pulse-glow" />
            <div className="w-24 h-px bg-gradient-to-r from-cyan via-purple to-pink" />
            <div className="w-3 h-3 rounded-full bg-pink animate-pulse-glow" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-pink" />
          </div>
        </div>
      </div>
    </section>
  );
}
