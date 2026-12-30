import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Volume2, VolumeOff, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import ReactPlayer from "react-player";

const projects = [
  {
    title: "Booking Engine Ad",
    category: "MOTION GRAPHICS",
    description: "A dynamic promotional showcase for a complex SaaS booking platform.",
    keyRole: "Built high-end motion graphics from wireframes, synchronized rhythmic transitions, and handled the full narrative pacing to make technical features feel exciting.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360014/01_Booking_Engine_d2_Motion_vxfbc6.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360014/01_Booking_Engine_d2_Motion_vxfbc6.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360014/01_Booking_Engine_d2_Motion_vxfbc6.mp4",
    color: "primary",
  },
  {
    title: "Real Estate Project Expo",
    category: "VIDEO EDITING",
    isVertical: true,
    description: "A festive promotional explainer for Brickfolio’s Global Property Expo 2025.",
    keyRole: "Blended visuals seamlessly with dynamic edits, rhythmic pacing, and energetic audio to build momentum and drive strong audience engagement.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/vc_h264,ac_aac,w_720,h_1280,c_limit,q_auto:good/v1798360076/06_Brickfolio_V1_chvuak.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360076/06_Brickfolio_V1_chvuak.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360076/06_Brickfolio_V1_chvuak.mp4",
    color: "accent",
  },
  {
    title: "MindLyft AI Admissions Promo",
    category: "MOTION GRAPHICS",
    isVertical: true,
    description: "MindLyft AI promo reel: Bridging the gap between college syllabus and hands-on engineering.",
    keyRole: "Created 2D motion graphics, vector UI animations, and dynamic typography in After Effects, with presenter integration, editing, and sound design in Premiere Pro.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360522/AI_skill_gap_ctjoru.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360522/AI_skill_gap_ctjoru.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360522/AI_skill_gap_ctjoru.mp4",
    color: "secondary",
  },
  {
    title: "AI Mastery: Workshop Promo",
    category: "VIDEO EDITING",
    isVertical: false,
    description: "Fast-paced promo with Pritam Nagrale, showcasing AI in business to drive workshop sign-ups.",
    keyRole: "Handled end-to-end editing with fast cuts, bold motion graphics, and polished visuals to elevate the overall impact.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360098/ad_09_s_u8b5et.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360098/ad_09_s_u8b5et.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360098/ad_09_s_u8b5et.mp4",
    color: "accent",
  },
  {
    title: "Claude + Blender MCP Setup Guide",
    category: "MOTION GRAPHICS",
    isVertical: true,
    description: "A fast-paced, step-by-step tutorial reel for MindLyft AI (\"Tool of the Day\" EP/17) walking through how to connect Claude Desktop to Blender using the uv package manager and Blender MCP so AI can build 3D scenes directly.",
    keyRole: "Generated the core motion graphics and UI animations using Claude AI (Opus version), then brought everything into Adobe Premiere Pro to handle the cutting, clip integration, pacing, SFX, and complete sound design.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360686/Turn_your_prompts_into_3D_scenes_by_connecting_Claude_AI_directly_to_Blender_in_under_40_seconds_tqaluv.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360686/Turn_your_prompts_into_3D_scenes_by_connecting_Claude_AI_directly_to_Blender_in_under_40_seconds_tqaluv.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360686/Turn_your_prompts_into_3D_scenes_by_connecting_Claude_AI_directly_to_Blender_in_under_40_seconds_tqaluv.mp4",
    color: "secondary",
  },
  {
    title: "Digital Card Ad",
    category: "MOTION GRAPHICS",
    description: "A premium 2D motion design piece for a financial technology product.",
    keyRole: "Managed the 2D lighting, texturing, and camera movement to create a photorealistic reveal of a high-end metal card from basic 2D assets.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1774002066/03_card_1_Motion_umoki7.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1774002066/03_card_1_Motion_umoki7.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1774002066/03_card_1_Motion_umoki7.mp4",
    color: "accent",
  },
  {
    title: "Clothing Brand Reel",
    category: "VIDEO EDITING",
    isVertical: true,
    description: "Vibrant, beat-synced streetwear edit with rapid outfit swaps and high-energy transitions.",
    keyRole: "Beat-mapped with sharp match-cuts, golden hour grading, and a triptych layout to create a punchy, high-end editorial feel.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360132/04_IMG_4713_pwd7qi.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360132/04_IMG_4713_pwd7qi.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360132/04_IMG_4713_pwd7qi.mp4",
    color: "primary",
  },
  {
    title: "Real Estate Informative Video",
    category: "VIDEO EDITING",
    description: "An informative video by NoBrokerage.com explaining freehold vs. leasehold properties.",
    keyRole: "Produced engaging, fast-paced content using motion graphics and B-roll while maintaining strong brand consistency.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360007/05_real_estate_bvhwsh.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360007/05_real_estate_bvhwsh.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360007/05_real_estate_bvhwsh.mp4",
    color: "secondary",
  },
  {
    title: "Indigestion Kit Product Ad",
    category: "VIDEO EDITING",
    description: "A professional commercial explainer for a digital healthcare product line.",
    keyRole: "Orchestrated the full post-production workflow, including detailed motion graphic call-outs, audio clean-up, and localized graphic text overlays.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798359979/07_Dr.Priyanka_Indigestion-Kit_English__lwdblx.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798359979/07_Dr.Priyanka_Indigestion-Kit_English__lwdblx.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798359979/07_Dr.Priyanka_Indigestion-Kit_English__lwdblx.mp4",
    color: "primary",
  },
  {
    title: "Operations Masterclass Promo",
    category: "MOTION GRAPHICS",
    isVertical: true,
    description: "A short-form video outlining a 5-step, 10-minute morning huddle to streamline business operations.",
    keyRole: "Executed post-production by synchronizing animated captions with audio, integrating motion graphics, and pacing b-roll to optimize short-form engagement.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360607/09_Simplified_logos_RAW_V1_dbsm0v.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360607/09_Simplified_logos_RAW_V1_dbsm0v.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360607/09_Simplified_logos_RAW_V1_dbsm0v.mp4",
    color: "accent",
  },
  {
    title: "Medicine Product Ad",
    category: "VIDEO EDITING",
    isVertical: true,
    description: "A pharmaceutical product advertisement designed for clarity and clinical trust.",
    keyRole: "Edited raw interview and B-roll footage into a coherent medical explainer, using clean motion overlays to highlight key performance data and benefits.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360557/Dr.Namita_Anoac-H_Constac__gcqbxd.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360557/Dr.Namita_Anoac-H_Constac__gcqbxd.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360557/Dr.Namita_Anoac-H_Constac__gcqbxd.mp4",
    color: "primary",
  },
  {
    title: "OhBeauty Promo",
    category: "VIDEO EDITING",
    isVertical: true,
    description: "A social media short showcasing the brand’s mobile interface, key beauty categories, and discounts.",
    keyRole: "Crafted a fast-paced vlog-style edit with dynamic overlays, smooth UI visuals, refined color grading, and balanced sound for an engaging promo.",
    video: "https://res.cloudinary.com/deoz95woz/video/upload/v1798360104/08_Makeup_Short_EDIT_ofbmxz.mp4",
    thumbnail: "https://res.cloudinary.com/deoz95woz/video/upload/so_1,w_640,h_360,c_fill,g_center,q_auto/v1798360104/08_Makeup_Short_EDIT_ofbmxz.jpg",
    preview: "https://res.cloudinary.com/deoz95woz/video/upload/so_0,du_3,w_480,c_limit,q_auto:eco,ac_none/v1798360104/08_Makeup_Short_EDIT_ofbmxz.mp4",
    color: "secondary",
  }
];

interface CareerSectionProps {
  onModalToggle?: (isOpen: boolean) => void;
}

const CareerSection = ({ onModalToggle }: CareerSectionProps) => {
  const [maximizedProject, setMaximizedProject] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (onModalToggle) {
      onModalToggle(maximizedProject !== null);
    }
  }, [maximizedProject, onModalToggle]);

  // Handle modal play state to prevent "stuck on loading" on mobile
  const [modalVideoPlaying, setModalVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetControlsTimer = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 3000); // Hide after 3 seconds of idle
  };

  const openProject = (index: number) => {
    setMaximizedProject(index);
    setHoveredIndex(null);
    resetControlsTimer();
  };

  const closeProject = () => {
    setMaximizedProject(null);
    setModalVideoPlaying(false);
    setIsMuted(false);
    setShowControls(true);
  };

  useEffect(() => {
    if (maximizedProject === null) return;
    // Wait for the player to mount before attempting playback.
    const timer = setTimeout(() => setModalVideoPlaying(true), 400);
    return () => {
      clearTimeout(timer);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [maximizedProject]);

  return (
    <section id="career" className="pt-8 pb-24 md:pt-16 px-6 md:px-12 lg:px-20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
          className="mb-12 text-center md:text-left"
        >
          <p className="text-[12px] tracking-[0.3em] text-primary mb-2 font-accent uppercase">02 — CAREER SAGA</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-2">
            Selected <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl">
            A showcase of projects spanning video editing and motion design.
          </p>
        </motion.div>

        <div className="relative">
          <div className={`project-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ease-in-out ${!showAll ? 'max-h-[2150px] md:max-h-[1650px] lg:max-h-[1120px] overflow-hidden' : 'max-h-[10000px]'}`}>
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl overflow-hidden border-glow bg-card/30 hover-glow flex flex-col cursor-pointer"
                onClick={() => openProject(i)}
                onMouseEnter={() => {
                  if (maximizedProject === null) setHoveredIndex(i);
                }}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Video embed area */}
                <div className="aspect-video bg-muted/20 relative overflow-hidden group/video-card shrink-0">
                  {/* Cloudinary previews use a short, muted clip instead of the full video. */}
                  <div className="absolute inset-0 z-0 bg-black/40 group-hover/video-card:bg-black/10 transition-colors duration-500" />

                  {hoveredIndex === i ? (
                    <video
                      src={project.preview}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/video-card:scale-105"
                      preload="metadata"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      unoptimized
                      className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[40%] group-hover/video-card:opacity-100 group-hover/video-card:grayscale-0 transition-all duration-700"
                    />
                  )}

                  <div
                    className="absolute inset-0 flex items-center justify-center cursor-pointer z-10 bg-gradient-to-t from-background/90 via-transparent to-transparent group-hover/video-card:from-background/40 transition-all duration-500"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-primary/40 flex items-center justify-center group-hover/video-card:border-primary group-hover/video-card:bg-primary/10 group-hover/video-card:scale-110 transition-all duration-300 backdrop-blur-sm">
                      <Play className="text-primary ml-1" size={28} />
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[9px] tracking-[0.20em] text-${project.color} font-bold uppercase`}>
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl md:text-2xl mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-4">
                    <p className="text-xs md:text-sm text-foreground/65 leading-relaxed italic border-l-2 border-primary/30 pl-2 py-1">
                      {project.description}
                    </p>

                    <div className="pt-4 border-t border-white/5">
                      <p className="text-[11px] text-primary font-bold uppercase tracking-widest mb-1 opacity-80">Key Impact</p>
                      <p className="text-xs md:text-[13px] text-foreground/90 leading-relaxed font-medium">{project.keyRole}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {!showAll && (
            <div className="project-expand absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/90 to-transparent flex items-end justify-center pb-8 z-20 pointer-events-none">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => setShowAll(true)}
                className="pointer-events-auto group relative flex items-center gap-3 px-10 py-4 rounded-full bg-background/50 border border-primary/20 hover:border-primary/50 transition-all duration-500 overflow-hidden shadow-[0_0_20px_rgba(48,217,237,0.1)] hover:shadow-[0_0_30px_rgba(48,217,237,0.2)] backdrop-blur-md"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative text-primary font-display font-bold uppercase tracking-[0.2em] text-xs">Explore All Projects</span>
                <ChevronDown className="relative text-primary group-hover:translate-y-1 transition-transform duration-300" size={18} />
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Maximize Modal */}
      <AnimatePresence>
        {maximizedProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 md:p-10"
            onClick={closeProject}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`relative ${projects[maximizedProject].isVertical ? 'aspect-[9/16] w-[min(100%,50.625dvh)]' : 'w-full max-w-6xl aspect-video'} bg-black rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(48,217,237,0.2)]`}
              onClick={(e) => {
                e.stopPropagation();
                resetControlsTimer();
              }}
              onMouseMove={resetControlsTimer}
              onTouchStart={resetControlsTimer}
            >
              <div className="w-full h-full">
                <ReactPlayer
                  src={projects[maximizedProject].video}
                  playing={modalVideoPlaying}
                  controls={true}
                  playsInline={true}
                  muted={isMuted}
                  width="100%"
                  height="100%"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '1.5rem', overflow: 'hidden' }}
                  onPlay={() => {
                    setModalVideoPlaying(true);
                    resetControlsTimer();
                  }}
                  onPause={() => {
                    setModalVideoPlaying(false);
                    resetControlsTimer();
                  }}
                  onStart={resetControlsTimer}
                />

                {/* Leave the native controls unobstructed while allowing center-tap playback. */}
                <div
                  className="absolute inset-0 z-20 cursor-pointer"
                  style={{ bottom: "60px" }} // Leave the bottom area (playing bar) interactive for the native player
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalVideoPlaying(!modalVideoPlaying); // Toggle play/pause on center tap
                    resetControlsTimer();
                  }}
                  onMouseMove={resetControlsTimer}
                  onTouchStart={resetControlsTimer}
                />
              </div>

              {/* Mute Button (Animate opacity instead of removing from DOM for stability) */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: showControls ? 1 : 0,
                  y: showControls ? 0 : 10,
                  pointerEvents: showControls ? "auto" : "none"
                }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 0, 0, 0.6)" }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                  resetControlsTimer();
                }}
                className="absolute bottom-12 md:bottom-12 right-3 z-30 flex items-center justify-center rounded-full bg-black/40 text-white border border-white/10 backdrop-blur-xl shadow-2xl group transition-colors duration-300"
                style={{ width: '30px', height: '30px' }}
                title={isMuted ? "Unmute" : "Mute"}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isMuted ? 'muted' : 'unmuted'}
                    initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.5, opacity: 0, rotate: 10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    {isMuted ? (
                      <VolumeOff className="w-5 h-5 text-red-400 group-hover:text-red-300 drop-shadow-[0_0_8px_rgba(248,113,113,0.4)]" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-primary group-hover:text-primary-foreground drop-shadow-[0_0_8px_rgba(var(--primary),0.4)]" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              {/* Close Button (Animate opacity instead of removing from DOM) */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: showControls ? 1 : 0,
                  scale: showControls ? 1 : 0.8,
                  pointerEvents: showControls ? "auto" : "none"
                }}
                transition={{ duration: 0.3 }}
                onClick={(e) => {
                  e.stopPropagation();
                  closeProject();
                }}
                className="absolute top-6 right-11 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 text-white border border-white/10 hover:bg-primary hover:border-primary transition-all group active:scale-95 backdrop-blur-md"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
              </motion.button>

              {/* Mobile Swipe-down indicator */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/20 md:hidden" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CareerSection;
