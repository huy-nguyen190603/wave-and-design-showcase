import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

/**
 * One entry per project card, rendered top to bottom.
 * To add a project, add one object with these fields. Nothing else needs to change.
 */
type Project = {
  id: string;
  name: string;
  logo: string;
  type: string;
  time: string;
  role: string;
  keyResult: string;
  description: string;
  /** Canva design ID, e.g. "DAHcTieeaS0" */
  canvaDesignId: string;
  /** Token from the deck's Canva share link (canva.com/design/<id>/<token>/...). Needed so the deck opens without a Canva login. */
  canvaShareToken: string;
  secondaryLink: {
    label: string;
    url: string;
    icon?: string;
  };
};

const projects: Project[] = [
  // auxmoney: add its entry HERE (first in the list = top card) once the deck is ready.
  {
    id: "impady",
    name: "IMPADY",
    logo: "/lovable-uploads/c2fae0fe-edf1-4926-9d19-dfae57c51058.png",
    type: "B2B Product Design (Startup)",
    time: "Feb 2024 – Nov 2025",
    role: "Product Designer (Zero-to-One)",
    keyResult: "Idea to launch · team grew 1 → 8 · 3 pilot customers",
    description: "Helped B2B companies show their product's value in concrete numbers, so their sales teams could prove ROI to clients.",
    canvaDesignId: "DAHcTieeaS0",
    canvaShareToken: "LAnHf2liyBOZpLl2fXovqw",
    secondaryLink: {
      label: "Visit IMPADY.com",
      url: "https://impady.com/",
      icon: "/lovable-uploads/c2fae0fe-edf1-4926-9d19-dfae57c51058.png",
    },
  },
  {
    id: "snapcare",
    name: "SNAPCARE",
    logo: "/lovable-uploads/8cb4848f-0c98-4459-b0f7-7d8a31f53de8.png",
    type: "Award-winning UX Case Study",
    time: "~6 months",
    role: "Solo Designer",
    keyResult: "EUt+ Incubation Program winner · featured in Frankfurter Rundschau",
    description: "A mobile solution for booking doctor appointments without phone calls — designed to reduce language and scheduling barriers in healthcare access.",
    canvaDesignId: "DAHcTi1lSz4",
    canvaShareToken: "bG6HvZev847N60pBVnYR_g",
    secondaryLink: {
      label: "Open prototype in Figma",
      url: "https://www.figma.com/proto/e71vytYcbY7rb760X9rvhU/Snapcare--Official-?page-id=0%3A1&node-id=439-5329&p=f&viewport=66%2C109%2C0.02&t=47iQjjNmlWttO80u-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=437%3A4608&show-proto-sidebar=1",
      icon: "/lovable-uploads/5116d23a-ff42-4904-8e73-c0631215e58a.png",
    },
  },
];

const canvaViewUrl = (p: Project) => `https://www.canva.com/design/${p.canvaDesignId}/${p.canvaShareToken}/view`;
const canvaEmbedUrl = (p: Project) => `${canvaViewUrl(p)}?embed`;

const primaryButtonClass = "bg-primary text-primary-foreground rounded-full h-11 md:h-10 px-6 sm:px-8 text-sm sm:text-base font-inter font-medium hover:opacity-90 transition-all duration-200 shadow-sm hover:shadow-md";
const secondaryButtonClass = "rounded-full h-11 md:h-10 px-5 text-sm font-inter font-medium border-muted-foreground/20 hover:border-primary hover:bg-primary/5";

const WorkSection = () => {
  // Only one case study is open at a time.
  const [openId, setOpenId] = useState<string | null>(null);

  return <section className="px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-inter font-bold tracking-tight mb-6 text-center">Selected Product Design Work</h2>
        </div>

        <div className="space-y-8">
          {projects.map(project => {
            const isOpen = openId === project.id;
            const panelId = `case-study-${project.id}`;
            return <Card key={project.id} className="project-card border border-border/10 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="p-6 sm:p-8">
                    {/* Project Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <img src={project.logo} alt={`${project.name} logo`} className="w-12 h-12 object-contain" />
                      <h3 className="text-xl md:text-2xl font-bold">{project.name}</h3>
                    </div>

                    <div className="space-y-6 max-w-3xl">
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-x-2">
                          <span className="text-sm font-bold text-foreground">Type of Project:</span>
                          <span className="text-sm">{project.type}</span>
                        </div>
                        <div className="flex flex-wrap gap-x-2">
                          <span className="text-sm font-bold text-foreground">Time:</span>
                          <span className="text-sm">{project.time}</span>
                        </div>
                        <div className="flex flex-wrap gap-x-2">
                          <span className="text-sm font-bold text-foreground">Role:</span>
                          <span className="text-sm">{project.role}</span>
                        </div>
                        <p className="pt-2 text-base font-bold text-[#111111]">
                          <span className="sr-only">Key result: </span>{project.keyResult}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-bold text-foreground mb-3">Description</p>
                        <p className="text-sm leading-relaxed">{project.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {/* Desktop/tablet: expand the deck inline */}
                        <Button className={`hidden md:inline-flex ${primaryButtonClass}`} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenId(isOpen ? null : project.id)}>
                          {isOpen ? "Hide case study" : "View case study"}
                        </Button>
                        {/* Mobile: open the deck full screen in Canva */}
                        <Button asChild className={`md:hidden ${primaryButtonClass}`}>
                          <a href={canvaViewUrl(project)} target="_blank" rel="noopener noreferrer">View case study</a>
                        </Button>

                        <Button asChild variant="outline" className={secondaryButtonClass}>
                          <a href={project.secondaryLink.url} target="_blank" rel="noopener noreferrer">
                            {project.secondaryLink.icon && <img src={project.secondaryLink.icon} alt="" className="w-3 h-3 object-contain" />}
                            {project.secondaryLink.label}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Case study deck: only loaded once opened */}
                  <div id={panelId} hidden={!isOpen} className={isOpen ? "hidden md:block px-6 sm:px-8 pb-8" : "hidden"}>
                    {isOpen && <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: 12, overflow: "hidden", background: "#000" }}>
                        <iframe src={canvaEmbedUrl(project)} title={`${project.name} case study`} loading="lazy" allow="fullscreen" allowFullScreen style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
                      </div>}
                  </div>
                </CardContent>
              </Card>;
          })}
        </div>
      </div>
    </section>;
};
export default WorkSection;
