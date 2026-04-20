"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

const letterAnimation = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

const headline1 = "EVERY   FRAME";
const headline2 = "TELLS  A  STORY";

function AnimatedText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          initial="hidden"
          animate="visible"
          variants={letterAnimation}
          className="inline-block"
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <div className="relative">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 animated-grid pointer-events-none" />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div className="space-y-8">
            {/* Main Headline - Letter by letter reveal with Clash Display */}
            <div className="space-y-1">
              <h1 
                className="font-clash text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #FFFFFF 0%, #00D4FF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(0, 212, 255, 0.4))",
                }}
              >
                <AnimatedText text={headline1} />
              </h1>
              <h1 
                className="font-clash text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #FFFFFF 0%, #00D4FF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(0, 212, 255, 0.4))",
                }}
              >
                <AnimatedText text={headline2} />
              </h1>
              
              {/* Gradient underline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
                className="h-1 w-64 sm:w-80 lg:w-96 mx-auto rounded-full"
                style={{
                  background: "linear-gradient(90deg, #00D4FF 0%, #7C3AED 100%)",
                  boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
                }}
              />
            </div>

            {/* Subtitle with bullet dots */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="flex flex-wrap justify-center items-center gap-3 text-gray-400"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Video Editor
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Motion Designer
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Graphic Designer
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <Link href="/projects">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 border-2 border-accent text-accent font-heading font-semibold rounded-full transition-all duration-300 hover:bg-accent/10 glow-cyan-hover flex items-center gap-2"
                >
                  View My Work
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-accent text-background font-heading font-semibold rounded-full transition-all duration-300 glow-cyan-hover"
                >
                  Let&apos;s Collaborate
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1 h-2 bg-accent rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Showreel Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold">
                Featured <span className="text-gradient">Showreel</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A glimpse into my world of motion and design
              </p>
            </div>

            {/* Video Container with cyan glow */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-video rounded-2xl overflow-hidden video-container glow-cyan border border-white/10"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10 pointer-events-none" />
              
              <video
                className="w-full h-full object-cover"
                controls
                poster="/images/video-poster.jpg"
                preload="metadata"
              >
                <source src="https://res.cloudinary.com/demo/video/upload/q_auto/sample-video.mp4" type="video/mp4" />
                <source src="/videos/showreel.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 bg-accent/90 rounded-full flex items-center justify-center glow-cyan cursor-pointer pointer-events-auto glow-pulse"
                >
                  <Play className="w-8 h-8 text-background ml-1" fill="#050A0E" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
