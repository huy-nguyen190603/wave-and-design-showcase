import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SlideViewer from "@/components/SlideViewer";
import { ArrowUpRight } from "lucide-react";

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
  description: string;
  /** Optional press/award links, shown under the description */
  featured?: { title: string; source: string; url: string }[];
  /**
   * Case-study deck as slide images: /public/case-studies/<id>/01.webp, 02.webp, …
   * To update a deck: export it from Canva as PDF, render each page to a 1920×1080
   * WebP with that numbering, and set the slide count here.
   */
  deck: {
    folder: string;
    slides: number;
  };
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
    description: "Helped B2B companies show their product's value in concrete numbers, so their sales teams could prove ROI to clients.",
    deck: { folder: "/case-studies/impady", slides: 14 },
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
    description: "A mobile solution for booking doctor appointments without phone calls — designed to reduce language and scheduling barriers in healthcare access.",
    featured: [
      {
        title: "European fireworks of ideas",
        source: "impact.h-da.de",
        url: "https://impact.h-da.de/en/incubation-program",
      },
      {
        title: "Europäische Uni als Fernziel",
        source: "Frankfurter Rundschau",
        url: "https://www.fr.de/rhein-main/darmstadt/europaeische-uni-als-fernziel-der-hochschule-darmstadt-93773945.html",
      },
    ],
    deck: { folder: "/case-studies/snapcare", slides: 13 },
    secondaryLink: {
      label: "Open prototype in Figma",
      url: "https://www.figma.com/proto/e71vytYcbY7rb760X9rvhU/Snapcare--Official-?page-id=0%3A1&node-id=439-5329&p=f&viewport=66%2C109%2C0.02&t=47iQjjNmlWttO80u-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=437%3A4608&show-proto-sidebar=1",
      icon: "/lovable-uploads/5116d23a-ff42-4904-8e73-c0631215e58a.png",
    },
  },
];

const labelClass = "text-xs font-medium uppercase tracking-wide text-muted-foreground";

const secondaryButtonClass = "rounded-full h-11 md:h-10 px-5 text-sm font-inter font-medium border-muted-foreground/20 hover:border-primary hover:bg-primary/5";

const WorkSection = () => {
  return <section className="px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-inter font-bold tracking-tight mb-6 text-center">Selected Product Design Work</h2>
        </div>

        <div className="space-y-8">
          {projects.map(project => <Card key={project.id} className="project-card border border-border/10 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="p-0 sm:p-8">
                  {/* Project Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <img src={project.logo} alt={`${project.name} logo`} className="w-12 h-12 object-contain" />
                    <h3 className="text-xl md:text-2xl font-bold">{project.name}</h3>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-8">
                    {/* Case study deck: always visible (2/3 on desktop); tap right half = next, left half = back */}
                    <div className="lg:col-span-2">
                      <SlideViewer name={project.name} folder={project.deck.folder} slides={project.deck.slides} />
                    </div>

                    {/* Project Info: on phones only the link button shows, the rest from tablet up */}
                    <div className="flex flex-col gap-6">
                      <dl className="hidden md:grid gap-4">
                        {[
                          ["Type of project", project.type],
                          ["Time", project.time],
                          ["Role", project.role],
                        ].map(([label, value]) => (
                          <div key={label}>
                            <dt className={labelClass}>{label}</dt>
                            <dd className="mt-1 text-sm text-[#111111]">{value}</dd>
                          </div>
                        ))}
                      </dl>

                      <div className="hidden md:block">
                        <p className={labelClass}>Description</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#111111]">{project.description}</p>
                      </div>

                      {project.featured && (
                        <div className="hidden md:block">
                          <p className={labelClass}>Featured in</p>
                          <ul className="mt-2 space-y-2">
                            {project.featured.map((f) => (
                              <li key={f.url}>
                                <a href={f.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-lg border border-border/60 px-3 py-2.5 hover:border-primary transition-colors">
                                  <span>
                                    <span className="block text-sm font-medium text-[#111111]">{f.title}</span>
                                    <span className="block text-xs text-muted-foreground">{f.source}</span>
                                  </span>
                                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-3">
                        <Button asChild variant="outline" className={secondaryButtonClass}>
                          <a href={project.secondaryLink.url} target="_blank" rel="noopener noreferrer">
                            {project.secondaryLink.icon && <img src={project.secondaryLink.icon} alt="" className="w-3 h-3 object-contain" />}
                            {project.secondaryLink.label}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
export default WorkSection;
