import Image from "next/image";
import { Asterisk, Bot, Clapperboard, Layers, MessageCircle, Orbit, Video, type LucideIcon } from "lucide-react";
import { portfolioImages } from "@/lib/media";

const technicalSkills = [
  { name: "Adobe Premiere Pro", category: "Editing", image: portfolioImages.premiere },
  { name: "Adobe After Effects", category: "Motion", image: portfolioImages.afterEffects },
  { name: "Autodesk Maya", category: "3D", image: portfolioImages.maya },
  { name: "Adobe Audition", category: "Audio", image: portfolioImages.audition },
  { name: "Adobe Photoshop", category: "Design", image: portfolioImages.photoshop },
  { name: "Nuke", category: "VFX", image: portfolioImages.nuke },
];

const aiSkills = [
  { name: "Kling AI", category: "AI video", icon: Orbit, color: "bg-cyan-500/20 text-cyan-300" },
  { name: "Omni", category: "Multimodal AI", icon: Layers, color: "bg-indigo-500/20 text-indigo-300" },
  { name: "Claude", category: "AI editing", icon: Asterisk, color: "bg-orange-500/20 text-orange-300" },
  { name: "Veo", category: "AI video", icon: Video, color: "bg-blue-500/20 text-blue-300" },
  { name: "ChatGPT", category: "LLM & prompting", icon: MessageCircle, color: "bg-teal-500/20 text-teal-300" },
  { name: "Other AI Tools", category: "Exploration", icon: Bot, color: "bg-slate-500/20 text-slate-300" },
  { name: "Seedance", category: "AI motion", icon: Clapperboard, color: "bg-indigo-500/20 text-indigo-300" },
];

type Skill = { name: string; category: string } & (
  { image: string } | { icon: LucideIcon; color: string }
);

function SkillPanel({ id, kicker, title, skills, showDiamond = false }: {
  id: string;
  kicker: string;
  title: string;
  skills: Skill[];
  showDiamond?: boolean;
}) {
  return (
    <div aria-labelledby={id} role="group" className="skill-panel @container">
      {showDiamond && <div className="reference-diamond reference-diamond--skills" aria-hidden="true" />}
      <div className="relative">
        <p className="reference-kicker">{kicker}</p>
        <h2 id={id} className="mb-5 font-display text-3xl font-bold tracking-tight sm:text-4xl xl:text-5xl">
          {title} <span className="reference-gradient">Skills</span>
        </h2>
        <ul className="grid gap-x-5 @min-[470px]:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill.name} className="skill-row">
              {"image" in skill ? (
                <Image src={skill.image} alt="" width={24} height={24} unoptimized className="skill-logo size-6 shrink-0 object-contain" />
              ) : (
                <span className={`grid size-6 shrink-0 place-items-center rounded-md ${skill.color}`}>
                  <skill.icon size={15} aria-hidden="true" />
                </span>
              )}
              <span className="min-w-0 flex-1 font-display text-sm font-semibold leading-snug">{skill.name}</span>
              <span className="skill-category">{skill.category}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AbilitiesSection() {
  return (
    <section id="abilities" aria-label="Technical and AI skills" className="reference-scene relative isolate scroll-mt-20 px-6 py-14 md:px-12 md:py-20 lg:px-20">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-2 xl:gap-6">
        <SkillPanel id="technical-skills" kicker="05 — Abilities" title="Technical" skills={technicalSkills} />
        <SkillPanel id="ai-skills" kicker="06 — AI Tools" title="AI" skills={aiSkills} showDiamond />
      </div>
    </section>
  );
}
