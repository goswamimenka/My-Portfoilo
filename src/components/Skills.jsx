import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Globe, Code, Database, Terminal, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Globe size={20} />,
      skills: [
        { name: "React.js", level: 90 },
        { name: "JavaScript / TypeScript", level: 85 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Bootstrap", level: 80 }
      ]
    },
    {
      title: "Backend",
      icon: <Terminal size={20} />,
      skills: [
        { name: "Node.js", level: 82 },
        { name: "Express.js", level: 80 },
        { name: "Django", level: 78 },
        { name: "Django REST Framework", level: 75 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      title: "Databases",
      icon: <Database size={20} />,
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 78 },
        { name: "PostgreSQL", level: 72 },
        { name: "SQLite", level: 75 }
      ]
    },
    {
      title: "Languages",
      icon: <Code size={20} />,
      skills: [
        { name: "Python", level: 82 },
        { name: "JavaScript", level: 88 },
        { name: "TypeScript", level: 80 },
        { name: "C++", level: 75 }
      ]
    },
    {
      title: "Tools & DevOps",
      icon: <Wrench size={20} />,
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "VS Code", level: 92 },
        { name: "Vercel / Render", level: 80 }
      ]
    }
  ];

  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-10 px-4 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest border border-orange-100">
            <BookOpen size={14} />
            <span>Skills</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal">What I Work With</h2>
          <div className="w-16 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 bg-orange-500 text-white rounded-xl shadow-inner flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-charcoal">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-orange-600">{skill.level}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-orange-50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-orange-500 rounded-full transition-all duration-[1500ms] ease-out" 
                        style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
