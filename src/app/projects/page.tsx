"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";

const categories = ["All", "Video Editing", "Motion Graphics", "Graphic Design", "Branding"];

const projects = [
  {
    id: 1,
    title: "Lumière Glow Skincare Ad",
    category: "Motion Graphics",
    thumbnail: "/images/project-1.jpg",
    video: "/videos/Lumiere_Glow_Ad.mp4",
    description: "Elegant skincare brand commercial with cinematic visuals",
  },
  {
    id: 2,
    title: "Drip Culture Reel",
    category: "Video Editing",
    thumbnail: "/images/project-2.jpg",
    video: "/videos/DRIP_CULTURE_REEL_1.mp4",
    description: "High-energy fashion reel with dynamic motion design",
  },
  {
    id: 3,
    title: "Ember Salt Promo",
    category: "Video Editing",
    thumbnail: "/images/project-3.jpg",
    video: "/videos/Ember_Salt_Promo_1.mp4",
    description: "Premium Restaurent Promotion Reel",
  },
  {
    id: 4,
    title: "Brand Identity Showcase",
    category: "Branding",
    thumbnail: "/images/1.png",
    images: ["/images/1.png", "/images/2.png"],
    video: null,
    description: "Complete brand identity and logo design collection",
  },
  {
    id: 5,
    title: "Social Media Campaign",
    category: "Graphic Design",
    thumbnail: "/images/Blue and White Modern Premium Services Instagram Post.png",
    images: ["/images/Blue and White Modern Premium Services Instagram Post.png"],
    video: null,
    description: "Instagram and TikTok campaign assets",
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A curated selection of my best work across video editing, motion graphics, and design
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full font-heading text-sm font-medium transition-all duration-300 border ${
                activeCategory === category
                  ? "bg-accent/20 text-accent border-accent glow-cyan"
                  : "bg-surface text-gray-400 hover:text-white hover:bg-surface-light border-white/10"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.03 }}
                className="group cursor-pointer"
                onClick={() => {
                  if (project.video) {
                    setSelectedProject(project);
                  } else if (project.images && project.images.length > 0) {
                    setSelectedImage(project.images[0]);
                    setCurrentImageIndex(0);
                  }
                }}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface mb-4 border border-white/10 card-glow">
                  {/* Thumbnail */}
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-surface-light to-surface" />
                  )}
                  
                  {/* Video on hover */}
                  {project.video && (
                    <video
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      muted
                      loop
                      playsInline
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                  )}

                  {/* Play button for videos */}
                  {project.video && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center glow-cyan glow-pulse"
                      >
                        <Play className="w-6 h-6 text-background ml-1" fill="#050A0E" />
                      </motion.div>
                    </div>
                  )}

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent/20 backdrop-blur-sm rounded-full text-xs font-medium text-accent border border-accent/30">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-heading text-xl font-semibold text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      className="text-gray-400 hover:text-accent transition-colors"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                  <p className="text-gray-500 text-sm">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Video Preview Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                {/* Video container */}
                <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/10">
                  <video
                    className="w-full h-full"
                    controls
                    autoPlay
                    playsInline
                  >
                    <source src={selectedProject.video!} type="video/mp4" />
                  </video>
                </div>

                {/* Project info */}
                <div className="mt-4 text-center">
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-gray-400 mt-1">{selectedProject.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Image Preview Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors z-10"
                >
                  <X className="w-8 h-8" />
                </button>

                {/* Find current project and its images */}
                {(() => {
                  const currentProject = projects.find(p => p.images?.includes(selectedImage));
                  const images = currentProject?.images || [selectedImage];
                  const currentIdx = images.indexOf(selectedImage);
                  const hasMultiple = images.length > 1;

                  return (
                    <>
                      {/* Navigation arrows for multiple images */}
                      {hasMultiple && (
                        <>
                          <button
                            onClick={() => setSelectedImage(images[currentIdx > 0 ? currentIdx - 1 : images.length - 1])}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
                          >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            onClick={() => setSelectedImage(images[currentIdx < images.length - 1 ? currentIdx + 1 : 0])}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
                          >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                          {/* Image counter */}
                          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-sm">
                            {currentIdx + 1} / {images.length}
                          </div>
                        </>
                      )}

                      {/* Image */}
                      <img
                        src={selectedImage}
                        alt="Project"
                        className="w-full h-auto rounded-xl border border-white/10"
                      />
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
