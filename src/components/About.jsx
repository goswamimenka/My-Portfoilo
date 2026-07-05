import React from 'react';
import { BookOpen, Code, Terminal, Globe, Heart, GraduationCap } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: <Code size={20} />, title: "Full Stack Dev", desc: "MERN + Django expert" },
    { icon: <Terminal size={20} />, title: "ML Instructor", desc: "Trained 50+ students" },
    { icon: <Globe size={20} />, title: "International Work", desc: "Client in Dubai" },
    { icon: <Heart size={20} />, title: "Passionate Coder", desc: "Always learning" }
  ];

  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      school: "Anugrah Narayan College, Patna",
      year: "2023 - 2025",
      status: "Current"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Patna Women's College",
      year: "2020 - 2023",
      status: "Completed"
    },
    {
      degree: "Intermediate (Science)",
      school: "JD Women's College, Patna",
      year: "2018 - 2020",
      status: "Completed"
    }
  ];

  return (
    <section id="about" className="py-10 px-4 bg-orange-50/50">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* About Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest border border-orange-200">
            <BookOpen size={14} />
            <span>About Me</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal">Who I Am</h2>
          <div className="w-16 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
            <p>
              Hi! I'm <span className="font-bold text-charcoal">Menka Giri</span>, a passionate Full Stack Developer from Patna, Bihar. I completed my MCA from Anugrah Narayan College (2023–25) and BCA from Patna Women's College (2020–23).
            </p>
            <p>
              I specialize in building modern web applications using the <span className="font-bold text-orange-600">MERN stack</span> and <span className="font-bold text-orange-600">Django</span>. My journey spans from developing enterprise-level MIS portals to crafting business websites for international clients.
            </p>
            <p>
              Beyond coding, I've had the privilege of serving as an <span className="font-bold text-charcoal">ML Instructor</span> at NIELIT, where I trained students in Machine Learning and Python — a role I found incredibly fulfilling.
            </p>
            <p>
              I'm always excited to take on new challenges and collaborate on meaningful projects. When I'm not coding, I enjoy exploring new technologies and staying up-to-date with industry trends.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-start space-y-4">
                <div className="p-3 bg-orange-500 text-white rounded-xl shadow-inner">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="pt-12">
          <h3 className="text-2xl font-bold mb-10 flex items-center space-x-3 text-charcoal">
            <GraduationCap className="text-orange-500" size={28} />
            <span>Education</span>
          </h3>
          
          <div className="space-y-6 relative ml-3">
            {/* Vertical Line */}
            <div className="absolute left-[7px] top-4 bottom-4 w-0.5 bg-orange-200"></div>
            
            {education.map((edu, idx) => (
              <div key={idx} className="relative pl-10 group">
                {/* Node */}
                <div className="absolute w-4 h-4 bg-orange-500 rounded-full left-0 top-6 border-4 border-white shadow-sm group-hover:scale-125 transition-transform"></div>
                
                <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 group-hover:border-orange-200 transition-colors">
                  <div>
                    <h4 className="font-bold text-charcoal text-lg">{edu.degree}</h4>
                    <p className="text-gray-500">{edu.school}</p>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-1">
                    <span className="text-sm font-bold text-gray-400">{edu.year}</span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${edu.status === 'Current' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>
                      {edu.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
