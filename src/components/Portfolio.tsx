"use client";

import { useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import CareerSection from "@/components/CareerSection";
import { motion, useScroll, useTransform } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import BackToTop from "@/components/BackToTop";
import { portfolioImages } from "@/lib/media";

const Scene3D = dynamic(() => import("@/components/Scene3D"), { ssr: false });

export default function Portfolio({ about, children }: { about: ReactNode; children: ReactNode }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 0.8, 0.8, 0]);

  return (
    <SmoothScroll>
      <CustomCursor isVideoOpen={isVideoOpen} />
      <div ref={containerRef} className="min-h-screen bg-background/90 text-foreground overflow-x-hidden relative">
        {/* Fixed Background Layer */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          {/* Background Image */}
          <motion.div
            style={{ y: bgY }}
            className="absolute inset-0 opacity-20"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${portfolioImages.heroBackground})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </motion.div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/80 z-[1]" />

          {/* 3D Scene */}
          <motion.div style={{ opacity }} className={`absolute inset-0 z-[2] ${isVideoOpen ? "invisible" : ""}`}>
            <Scene3D active={!isVideoOpen} />
          </motion.div>
        </div>

        {/* Scrollable Content */}
        <div className="relative z-10">
          <Header />
          <HeroSection />

          <div className="line-accent" />
          {about}
          <div className="line-accent" />
          <CareerSection onModalToggle={setIsVideoOpen} />
          {children}
        </div>
        <BackToTop isHidden={isVideoOpen} />
      </div>
    </SmoothScroll>
  );
}
