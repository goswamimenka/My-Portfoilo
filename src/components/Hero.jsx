import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import Img from '../assets/My Pic.jpg';
import { ArrowRight } from 'lucide-react';

const useCountUp = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);

  return { count, countRef };
};

export default function Hero() {
  const projectsCount = useCountUp(15);
  const techCount = useCountUp(20);
  const expCount = useCountUp(18);
  const certCount = useCountUp(3);

  const tags = ['React', 'Node.js', 'MongoDB', 'Python', 'Django', 'TypeScript', 'Tailwind', 'PostgreSQL'];
  
  return (
    <section id="hero" className="min-h-screen pt-24 pb-12 px-4 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="space-y-8 z-10 relative">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-[#fef2eb] text-orange-500 rounded-full text-sm font-bold">
            <span className="w-2.5 h-2.5 bg-orange-400 rounded-full"></span>
            <span>नमस्ते, Welcome to my portfolio</span>
          </div>

          <div className="relative">
            <h1 className="text-7xl sm:text-8xl md:text-[7rem] font-black text-[#111118] leading-[1.05] tracking-tight">
              Menka <br /> Giri
            </h1>
          </div>

          <div className="pt-2 flex items-center space-x-4">
            <div className="w-12 h-0.5 bg-orange-500"></div>
            <h2 className="text-xl md:text-2xl font-bold text-orange-500">
              Full Stack Developer &middot; MERN Stack
            </h2>
          </div>
          
          <p className="mt-4 text-lg text-gray-500 max-w-md leading-relaxed font-medium">
            MCA student at AN College Patna — building scalable web apps, clean APIs, and smart ML pipelines. From MongoDB to React, I ship things that work.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <Link to="projects" smooth={true} offset={-80} duration={500} className="px-8 py-3.5 bg-[#e8772e] text-white rounded-full font-bold flex items-center justify-center space-x-2 hover:bg-orange-600 transition-colors cursor-pointer">
              <span>View My Work</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="contact" smooth={true} offset={-80} duration={500} className="px-8 py-3.5 border-2 border-[#111118] text-[#111118] rounded-full font-bold text-center hover:bg-[#111118] hover:text-white transition-colors cursor-pointer">
              Let's Connect
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 pt-12">
            <div ref={projectsCount.countRef}>
              <p className="text-3xl sm:text-4xl font-black text-[#e8772e]">{projectsCount.count}+</p>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">Projects</p>
            </div>
            <div ref={techCount.countRef}>
              <p className="text-3xl sm:text-4xl font-black text-[#e8772e]">{techCount.count}+</p>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">Technologies</p>
            </div>
            <div ref={expCount.countRef}>
              <p className="text-3xl sm:text-4xl font-black text-[#e8772e]">{expCount.count}mo</p>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">Experience</p>
            </div>
            <div ref={certCount.countRef}>
              <p className="text-3xl sm:text-4xl font-black text-[#e8772e]">{certCount.count}</p>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">Certifications</p>
            </div>
          </div>
        </div>

        {/* Right Content - Floating Cards & Profile Circle */}
        <div className="relative h-[650px] w-full flex justify-end mt-16 lg:mt-0 lg:ml-10">
          
          {/* Editor Card */}
          <div className="absolute top-0 left-0 w-[420px] bg-[#1a1b26] rounded-3xl p-6 shadow-2xl z-20 border border-gray-800">
            <div className="flex items-center mb-6">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-[#f56565]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ecc94b]"></div>
                <div className="w-3 h-3 rounded-full bg-[#48bb78]"></div>
              </div>
              <div className="mx-auto text-gray-500 text-xs font-mono">menka.ts</div>
            </div>
            <div className="font-mono text-sm leading-relaxed text-[#a9b1d6]">
              <p><span className="text-[#c678dd]">const</span> <span className="text-[#e5c07b]">menka</span> = {'{'}</p>
              <p className="pl-4"><span className="text-[#61afef]">name:</span> <span className="text-[#98c379]">"Menka Giri"</span>,</p>
              <p className="pl-4"><span className="text-[#61afef]">role:</span> <span className="text-[#98c379]">"Full Stack Dev"</span>,</p>
              <p className="pl-4"><span className="text-[#61afef]">stack:</span> [<span className="text-[#98c379]">"React"</span>, <span className="text-[#98c379]">"Node"</span>, <span className="text-[#98c379]">"MongoDB"</span>],</p>
              <p className="pl-4"><span className="text-[#61afef]">location:</span> <span className="text-[#98c379]">"Patna, Bihar 📍"</span>,</p>
              <p className="pl-4"><span className="text-[#61afef]">status:</span> <span className="text-[#98c379]">"Open to Work ✅"</span></p>
              <p>{'}'}</p>
              <p className="mt-2 text-gray-500">{'>'} <span className="animate-pulse inline-block w-2 h-4 bg-orange-500 align-middle"></span></p>
            </div>
          </div>

          {/* Tech Stack Card */}
          <div className="absolute top-[280px] left-0 w-[420px] bg-white border border-gray-100 rounded-3xl p-6 shadow-xl z-20">
            <h4 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4">TECH STACK</h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-[#fef2eb] text-[#e8772e] text-xs font-bold rounded-full border border-orange-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Giant Profile Circle */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 w-[400px] h-[400px] rounded-full bg-[#fdf3e7] z-30 shadow-2xl flex items-center justify-center overflow-visible border-8 border-white">
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <img 
                src={Img} 
                alt="Menka Giri" 
                className="w-full h-full object-cover"
                id="profile-pic"
              />
            </div>
            {/* Green dot on the circle edge */}
            <div className="absolute top-[25%] left-[5%] w-3 h-3 bg-[#48bb78] rounded-full border border-white"></div>
          </div>

        </div>

      </div>
    </section>
  );
}
