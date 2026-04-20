"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const tools = [
  { name: "Premiere Pro", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", color: "#9999FF" },
  { name: "After Effects", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", color: "#9999FF" },
  { name: "Photoshop", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", color: "#31A8FF" },
  { name: "Illustrator", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", color: "#FF9A00" },
  { name: "DaVinci Resolve", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", color: "#FF6B6B" },
  { name: "Canva", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5", color: "#00C4CC" },
];

const skills = [
  { name: "Video Editing", level: 95 },
  { name: "Motion Graphics", level: 90 },
  { name: "Color Grading", level: 85 },
  { name: "Graphic Design", level: 92 },
  { name: "Brand Identity", level: 88 },
];

const timeline = [
  { year: "2023", title: "Started Journey", description: "Began my creative journey in the world of visual storytelling" },
  { year: "2024", title: "Focus on Editing & Design", description: "Dedicated focus on video editing and graphic designing" },
  { year: "2025", title: "First Major Client", description: "Landed my first big brand project" },
  { year: "2026", title: "Professional Editor", description: "Working as a professional editor and freelancer" },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-medium text-white">{name}</span>
        <span className="text-accent text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-surface rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #00D4FF 0%, #7C3AED 100%)",
            boxShadow: "0 0 10px rgba(0, 212, 255, 0.5)"
          }}
        />
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Animated Blob */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square max-w-md mx-auto lg:mx-0"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 gradient-blob rounded-[40%_60%_70%_30%/40%_50%_60%_50%]"
              />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute inset-8 bg-accent/30 blur-2xl rounded-[60%_40%_30%_70%/60%_30%_70%_40%]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="text-center"
                >
                  <span className="font-heading text-8xl lg:text-9xl font-bold text-white/20">HK</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Right - Bio */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold">
                Hi, I&apos;m <span className="text-gradient">Hamza Khan</span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                I&apos;m a passionate Video Editor and Graphic Designer who crafts motion and visual 
                stories that leave an impact. From cinematic edits to bold brand identities — 
                I bring ideas to life frame by frame.
              </p>
              <p className="text-gray-400 leading-relaxed">
                With over 5 years of experience in the creative industry, I&apos;ve had the privilege 
                of working with brands, artists, and businesses to create compelling visual narratives 
                that resonate with their audiences.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Creative Philosophy */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-surface/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              Creative <span className="text-gradient">Philosophy</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="space-y-3">
                <h3 className="font-heading text-xl font-semibold text-white">Story First</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Every frame should serve the narrative. I believe in crafting stories that connect 
                  emotionally with the audience.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-heading text-xl font-semibold text-white">Visual Impact</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Bold visuals that capture attention and leave lasting impressions. 
                  Design that speaks before words do.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-heading text-xl font-semibold text-white">Precision & Flow</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Meticulous attention to timing, rhythm, and transitions. 
                  Every cut, every color grade matters.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools of the Trade */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Tools of the <span className="text-gradient">Trade</span>
            </h2>
            <p className="text-gray-400">Software I use to bring ideas to life</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex flex-col items-center gap-3 p-6 rounded-xl bg-surface border border-white/10 hover:border-accent/50 transition-all duration-300 card-glow"
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ 
                    backgroundColor: `${tool.color}15`,
                    boxShadow: `0 0 20px ${tool.color}30`
                  }}
                >
                  <svg
                    className="w-7 h-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={tool.color}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={tool.icon} />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-300 text-center">{tool.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-surface/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              The <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-gray-400">My path through the creative world</p>
          </motion.div>

          <div className="relative">
            {/* Vertical Line with gradient */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-purple/50 to-accent/50 md:-translate-x-1/2" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Glowing Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-background md:-translate-x-1/2 z-10 glow-pulse" 
                  style={{ boxShadow: "0 0 20px #00D4FF, 0 0 40px #00D4FF" }}
                />

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"
                }`}>
                  <div className="p-4 rounded-xl bg-surface/50 border border-white/5 hover:border-accent/30 transition-all duration-300">
                    <span className="text-accent font-heading font-bold text-lg">{item.year}</span>
                    <h3 className="font-heading text-xl font-semibold text-white mt-1">{item.title}</h3>
                    <p className="text-gray-400 mt-2">{item.description}</p>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Skills & <span className="text-gradient">Expertise</span>
            </h2>
            <p className="text-gray-400">Areas where I excel</p>
          </motion.div>

          <div className="space-y-6">
            {skills.map((skill, index) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
