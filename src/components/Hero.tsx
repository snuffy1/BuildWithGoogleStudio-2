import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, Layers, Zap, Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-end px-4 md:px-6 pb-12 md:pb-24 relative overflow-hidden">
      <div className="absolute top-8 md:top-12 left-4 md:left-6 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] opacity-50 md:opacity-100">
        Axon / Digital Frontier / 2026
      </div>
      
      <div className="absolute top-8 md:top-12 right-4 md:right-6 flex gap-4">
        <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center">
          <Plus className="w-4 h-4" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.5, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, ease: [0.87, 0, 0.13, 1] }}
        className="relative z-10"
      >
        <h1 className="font-display text-[24vw] md:text-[22vw] leading-[0.75] tracking-[-0.05em] uppercase slam-in">
          AXON <br />
          <span className="text-stroke">STUDIO</span>
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mt-8 md:mt-12 items-end">
        <div className="md:col-span-5 lg:col-span-4">
          <p className="font-mono text-[10px] md:text-[11px] uppercase leading-relaxed max-w-xs">
            Breaking the digital barrier through high-performance interaction and refractive aesthetics.
          </p>
        </div>
        <div className="md:col-span-7 lg:col-span-8 flex justify-start md:justify-end">
          <div className="flex flex-wrap items-center gap-6 md:gap-12 font-mono text-[9px] md:text-[10px] uppercase tracking-widest">
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Location</span>
              <span>Neo-Tokyo / Virtual</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-40">Status</span>
              <span className="text-accent">Active_</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Marquee = () => {
  return (
    <div className="marquee">
      <div className="marquee-content">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="font-display text-4xl md:text-6xl uppercase tracking-tighter">
            Digital Excellence • Refractive Art • Future Web • 
          </span>
        ))}
      </div>
    </div>
  );
};

export const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const features = [
    { title: "REFRACTION", desc: "Real-time glass transmission shaders with chromatic aberration." },
    { title: "BRUTALISM", desc: "Bold typography and raw grid structures for maximum impact." },
    { title: "KINETIC", desc: "Physics-based motion systems that respond to every user gesture." }
  ];

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.feature-card');
    if (!cards) return;

    gsap.fromTo(cards, 
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-48 px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-black">
        {features.map((f, i) => (
          <div
            key={i}
            className="feature-card p-8 md:p-12 border-b md:border-b-0 md:border-r border-black group hover:bg-black hover:text-white transition-colors duration-500 last:border-r-0"
          >
            <div className="font-mono text-[10px] mb-8 md:mb-12">0{i + 1} / 03</div>
            <h3 className="font-display text-4xl md:text-6xl uppercase leading-none mb-6 md:mb-8">{f.title}</h3>
            <p className="font-mono text-[10px] md:text-[11px] uppercase leading-relaxed opacity-60 group-hover:opacity-100">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const projects = [
    { title: "NEURAL_LINK", category: "AI / INTERFACE", image: "https://picsum.photos/seed/neural/800/1000" },
    { title: "CYBER_PUNK", category: "WEBGL / 3D", image: "https://picsum.photos/seed/cyber/800/1000" },
    { title: "VOID_CORE", category: "BRANDING / MOTION", image: "https://picsum.photos/seed/void/800/1000" }
  ];

  useEffect(() => {
    const items = containerRef.current?.querySelectorAll('.project-item');
    if (!items) return;

    items.forEach((item) => {
      const img = item.querySelector('.project-image');
      
      item.addEventListener('mouseenter', () => {
        gsap.to(img, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
      });
      
      item.addEventListener('mouseleave', () => {
        gsap.to(img, { opacity: 0, scale: 0.8, duration: 0.4, ease: 'power2.in' });
      });

      item.addEventListener('mousemove', (e: any) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        gsap.to(img, { x: x - 150, y: y - 200, duration: 0.6, ease: 'power2.out' });
      });
    });
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-48 px-4 md:px-6 border-t border-black">
      <div className="font-mono text-[10px] mb-12 uppercase tracking-widest">Selected_Works / 001-003</div>
      <div className="flex flex-col">
        {projects.map((p, i) => (
          <div
            key={i}
            className="project-item relative py-12 md:py-24 border-b border-black flex flex-col md:flex-row justify-between items-start md:items-center group cursor-none"
          >
            <div className="flex flex-col md:flex-row items-baseline gap-4 md:gap-12">
              <span className="font-mono text-[10px] opacity-40">0{i + 1}</span>
              <h3 className="font-display text-6xl md:text-[10vw] leading-none uppercase transition-all group-hover:italic group-hover:pl-8">
                {p.title}
              </h3>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest mt-4 md:mt-0 opacity-40 group-hover:opacity-100 transition-opacity">
              {p.category}
            </div>
            
            <div className="project-image absolute pointer-events-none opacity-0 scale-75 w-[300px] h-[400px] z-50 overflow-hidden border border-black hidden md:block">
              <img 
                src={p.image} 
                alt={p.title} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Contact = () => {
  return (
    <section className="py-24 md:py-48 px-4 md:px-6 border-t border-black bg-black text-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="font-display text-[12vw] md:text-[8vw] leading-[0.8] uppercase mb-12">
            LET'S <br /> COLLAB
          </h2>
          <p className="font-mono text-xs uppercase leading-relaxed max-w-sm opacity-60">
            Available for worldwide projects. We specialize in high-end digital experiences that push the boundaries of what's possible on the web.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-12">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] uppercase opacity-40">Inquiries</span>
            <a href="mailto:hello@axon.studio" className="font-display text-4xl md:text-6xl uppercase hover:text-accent transition-colors">
              hello@axon.studio
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] uppercase opacity-40">Socials</span>
            <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest">
              <a href="#" className="hover:text-accent transition-colors underline underline-offset-4">Instagram</a>
              <a href="#" className="hover:text-accent transition-colors underline underline-offset-4">Twitter</a>
              <a href="#" className="hover:text-accent transition-colors underline underline-offset-4">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
