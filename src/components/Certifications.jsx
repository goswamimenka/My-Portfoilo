import React from 'react';
import { Award, Cpu, Globe, Layers, Medal } from 'lucide-react';

export default function Certifications() {
  const certs = [
    {
      title: "Artificial Intelligence Fundamentals",
      issuer: "Coursera",
      year: "2023",
      badge: "IBM Certified",
      icon: <Cpu size={24} className="text-white" />,
      color: "bg-orange-600"
    },
    {
      title: "Web Development Bootcamp",
      issuer: "Patna Women's College",
      year: "2022",
      badge: "Certificate",
      icon: <Globe size={24} className="text-white" />,
      color: "bg-orange-500"
    },
    {
      title: "Blockchain Technology",
      issuer: "NIELIT",
      year: "2023",
      badge: "NIELIT Certified",
      icon: <Layers size={24} className="text-white" />,
      color: "bg-charcoal"
    }
  ];

  return (
    <section id="certifications" className="py-10 px-4 bg-orange-50/50">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest border border-orange-200">
            <Award size={14} />
            <span>Certifications</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal">Credentials & Courses</h2>
          <div className="w-16 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 flex flex-col items-center shadow-sm group">
              
              <div className={`w-20 h-20 rounded-3xl ${cert.color} shadow-lg flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300`}>
                {cert.icon}
              </div>
              
              <span className="px-4 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full mb-6 border border-orange-100">
                {cert.badge}
              </span>

              <h3 className="font-bold text-charcoal text-lg mb-4 leading-snug">{cert.title}</h3>
              
              <div className="mt-auto space-y-2">
                <p className="text-gray-500 text-sm font-medium">{cert.issuer}</p>
                <div className="flex items-center justify-center space-x-1 text-xs font-bold text-gray-400">
                  <Medal size={14} />
                  <span>{cert.year}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
