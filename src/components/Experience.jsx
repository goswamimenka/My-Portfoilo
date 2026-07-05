import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, ChevronRight, MapPin } from 'lucide-react';

const ExperienceCard = ({ exp, isLeft }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`relative flex flex-col md:flex-row items-center justify-between w-full transition-all duration-700 ease-out ${isLeft ? 'md:flex-row-reverse' : ''} ${isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isLeft ? 'md:-translate-x-12 translate-y-12 md:translate-y-0' : 'md:translate-x-12 translate-y-12 md:translate-y-0'}`}`}
    >
      
      {/* Center Node */}
      <div className="hidden md:block absolute left-1/2 w-4 h-4 bg-orange-500 rounded-full -translate-x-1/2 border-4 border-white shadow-sm z-10 transition-transform duration-300 hover:scale-125"></div>
      
      {/* Mobile Node */}
      <div className="md:hidden absolute left-4 w-4 h-4 bg-orange-500 rounded-full -translate-x-[7px] border-4 border-white shadow-sm z-10 mt-6"></div>

      {/* Empty space for alternating layout */}
      <div className="hidden md:block w-5/12"></div>

      {/* Content Card */}
      <div className="w-full pl-12 md:pl-0 md:w-5/12">
        <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-white text-xs font-bold rounded-full flex items-center space-x-1 bg-orange-500`}>
                <Briefcase size={12} />
                <span>{exp.type}</span>
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-400">{exp.period}</p>
              <p className="text-xs text-gray-400 flex items-center justify-end mt-1 space-x-1">
                <MapPin size={12} />
                <span>{exp.location}</span>
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-charcoal">{exp.title}</h3>
            <p className="text-orange-600 font-bold mt-1 group-hover:text-orange-500 transition-colors">{exp.company}</p>
          </div>

          <ul className="space-y-3">
            {exp.responsibilities.map((task, tIdx) => (
              <li key={tIdx} className="flex items-start text-gray-600 text-sm leading-relaxed">
                <ChevronRight size={16} className="text-orange-400 mt-0.5 shrink-0 mr-2" />
                <span>{task}</span>
              </li>
            ))}
          </ul>

        </div>
      </div>

    </div>
  );
};

export default function Experience() {
  const experiences = [
    {
      title: "Junior Full Stack Developer",
      company: "SG Innovation",
      period: "2024 - Present",
      location: "India",
      type: "Full-time",
      responsibilities: [
        "Developed and maintained full-stack web applications using MERN stack",
        "Collaborated with cross-functional teams to deliver client projects on time",
        "Implemented RESTful APIs and integrated third-party services",
        "Optimized application performance and improved user experience"
      ]
    },
    {
      title: "Full Stack Intern & ML Instructor",
      company: "NIELIT Buxar",
      period: "2023 - 2024",
      location: "Buxar, Bihar",
      type: "Internship + Teaching",
      responsibilities: [
        "Built the NIELIT Buxar MIS portal using MERN stack with Chart.js analytics",
        "Integrated Cloudinary for media management and JWT for secure auth",
        "Conducted Machine Learning workshops and trained students in Python & ML",
        "Designed curriculum for beginner-to-intermediate ML courses"
      ]
    },
    {
      title: "Web Developer",
      company: "Ninety9 Digital",
      period: "2023",
      location: "Dubai (Remote)",
      type: "Freelance",
      responsibilities: [
        "Designed and developed professional business website using React.js",
        "Delivered pixel-perfect UI components with responsive design",
        "Worked with international client across different time zones",
        "Optimized website for SEO and performance benchmarks"
      ]
    },
    {
      title: "Software Developer Trainee",
      company: "Aztech Technology",
      period: "2022 - 2023",
      location: "Patna, Bihar",
      type: "Training",
      responsibilities: [
        "Gained hands-on experience with full-stack development workflows",
        "Worked on real-world projects under senior developer mentorship",
        "Learned agile development methodologies and version control practices",
        "Contributed to frontend development using React and CSS frameworks"
      ]
    }
  ];

  return (
    <section id="experience" className="py-10 px-4 bg-orange-50/50 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest border border-orange-200">
            <Briefcase size={14} />
            <span>Experience</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal">My Journey</h2>
          <div className="w-16 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Center Vertical Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-orange-200 -translate-x-1/2"></div>
          
          {/* Left Vertical Line for Mobile */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-orange-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <ExperienceCard key={idx} exp={exp} isLeft={idx % 2 === 0} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
