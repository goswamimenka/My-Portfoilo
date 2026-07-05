import React from 'react';
import { Code, ExternalLink, Star } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "NIELIT Buxar MIS Portal",
      desc: "A comprehensive Management Information System for NIELIT Buxar with role-based access control, student records, course management, and analytics dashboard.",
      emoji: "🏛️",
      features: [
        "Role-based authentication",
        "Real-time analytics",
        "Cloudinary media management"
      ],
      tech: ["MERN", "Chart.js", "Cloudinary"],
      links: {
        code: "#",
        live: "#"
      }
    },
    {
      title: "Ninety9 Digital Business Website",
      desc: "Modern, responsive business website for a Dubai-based digital agency featuring smooth animations, service showcases, and lead generation forms.",
      emoji: "🌐",
      features: [
        "Smooth scroll animations",
        "Contact form with email integration",
        "SEO optimized structure"
      ],
      tech: ["React", "Tailwind", "Vite"],
      links: {
        code: "#",
        live: "#"
      }
    },
    {
      title: "House Price Prediction ML",
      desc: "Machine learning model to predict house prices using regression algorithms. Built with Python, scikit-learn, and deployed with a Flask API endpoint.",
      emoji: "🏡",
      features: [
        "Multiple regression algorithms compared",
        "Data preprocessing & feature engineering",
        "REST API with Flask"
      ],
      tech: ["Python", "Scikit-learn", "Flask"],
      links: {
        code: "#",
        live: "#"
      }
    }
  ];

  return (
    <section id="projects" className="py-10 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest border border-orange-100">
            <Code size={14} />
            <span>Projects</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal">Things I've Built</h2>
          <div className="w-16 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col h-full shadow-sm hover:-translate-y-2">
              
              {/* Emoji Cover with Hover Overlay */}
              <div className="h-48 bg-orange-50 flex items-center justify-center text-7xl relative overflow-hidden">
                <span className="group-hover:scale-110 transition-transform duration-500">{project.emoji}</span>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-orange-900/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a href={project.links.code} className="p-3 bg-white text-charcoal rounded-full hover:bg-orange-500 hover:text-white transition-colors" title="View Source">
                    <Code size={20} />
                  </a>
                  <a href={project.links.live} className="p-3 bg-white text-charcoal rounded-full hover:bg-orange-500 hover:text-white transition-colors" title="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-charcoal mb-4">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed flex-grow">
                  {project.desc}
                </p>
                
                <ul className="space-y-3 mt-auto mb-6">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-sm text-gray-500">
                      <Star size={14} className="text-orange-400 mt-0.5 shrink-0 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                  {project.tech.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-lg border border-orange-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
