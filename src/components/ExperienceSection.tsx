import Image from "next/image";
import { ChevronDown, Clapperboard } from "lucide-react";
import { portfolioImages } from "@/lib/media";

const experiences = [
  {
    year: "Jan 2024 - Aug 2025",
    role: "Freelance Video Editor",
    company: "Independent",
    description: "Conducted freelance video editing projects for various clients, delivering high-quality visual content.",
    achievements: [
      "Edited video for various clients",
      "Created engaging visual effects and transitions",
      "Deliver final videos within deadline",
      "Managed multiple projects simultaneously"
    ]
  },
  {
    year: "Feb 2025 - Aug 2025",
    role: "Video Editor Intern",
    company: "Yellow Shutter Media, Pune",
    logo: portfolioImages.yellowShutter,
    logoStyle: "experience-logo--yellow-shutter",
    description: "6-month paid internship focused on professional video editing workflows and media production.",
    achievements: [
      "Demonstrated expertise in editing promotional videos, documentaries, and commercials for clients",
      "Developed and implemented creative strategies to maximize visual appeal of videos",
      "Collaborated with clients to refine concepts and ensure timely delivery",
      "Created engaging storytelling through precise cuts, transitions, sound design, and motion graphics"
    ]
  },
  {
    year: "Oct 2025 - Sept 2025",
    role: "Video Editor & Motion Graphic Designer",
    company: "Innothoughts Systems Pvt Ltd, Pune",
    logo: portfolioImages.innothoughts,
    logoStyle: "experience-logo--innothoughts",
    description: "Full-time role managing video production and dynamic motion graphics for diverse digital platforms.",
    achievements: [
      "Edited promotional videos, commercials, social media content, YouTube videos, short films and corporate presentations",
      "Strong understanding of storytelling, pacing, color grading, sound design, and motion graphics",
      "Managed end-to-end post-production workflows including footage organization, rough cuts, and final edits",
      "Exported optimized content for multiple platforms and managed digital asset organization"
    ]
  },
  {
    year: "Sept 2025 - Present",
    role: "Video Editor & AI Content Creator",
    company: "MindLyft AI, Pune",
    logo: portfolioImages.mindlyft,
    logoStyle: "experience-logo--mindlyft",
    featured: true,
    description: "Role managing diverse video production, educational content editing, and generative AI video creation for digital and social media platforms.",
    achievements: [
      "Edited podcasts, lectures, explainer videos, and educational content alongside social media AI videos",
      "Created original AI-generated videos using advanced generative AI tools",
      "Applied strong storytelling, pacing, sound design, and motion graphics to enhance viewer engagement",
      "Delivered platform-optimized exports and managed structured post-production workflows"
    ]
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="reference-scene relative isolate scroll-mt-20 px-6 py-14 md:px-12 md:py-20 lg:px-20">
      <div className="reference-diamond reference-diamond--timeline" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <p className="reference-kicker">04 — Professional Experience</p>
        <h2 id="experience-heading" className="mb-8 font-display text-4xl font-bold tracking-tight md:mb-10 md:text-5xl">
          Experience <span className="reference-gradient">Timeline</span>
        </h2>

        <ol className="experience-track">
          {experiences.map((item) => (
            <li key={item.company} className="experience-entry">
              <div className={`experience-badge ${item.featured ? "experience-badge--violet" : ""}`} aria-hidden="true">
                {item.logo ? (
                  <span className={`experience-logo ${item.logoStyle}`}>
                    <Image src={item.logo} alt="" width={480} height={480} unoptimized />
                  </span>
                ) : (
                  <Clapperboard size={29} className="text-secondary" strokeWidth={1.65} />
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold text-primary">{item.year}</p>
                <h3 className="mt-1.5 font-display text-sm font-bold leading-snug">{item.role}</h3>
                <p className="mt-1 text-xs text-foreground/80">{item.company}</p>
                <p className="mt-2 max-w-[33ch] text-xs leading-relaxed text-foreground/65 md:mx-auto">{item.description}</p>
                <details name="experience-contributions" className="group/contributions mt-2.5 text-left">
                  <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-1 rounded text-[11px] font-semibold text-primary/90 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary max-md:mx-0 [&::-webkit-details-marker]:hidden">
                    Key contributions
                    <ChevronDown aria-hidden="true" size={12} className="transition-transform group-open/contributions:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <ul className="mt-2 space-y-1.5 rounded-xl border border-primary/15 bg-background/85 py-3 pl-6 pr-3 text-xs leading-relaxed text-foreground/80 list-disc marker:text-primary">
                    {item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                  </ul>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
