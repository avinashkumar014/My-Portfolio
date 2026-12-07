import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
   {
    title: "GenAI Resume Analyzer Interview Prep System",
    description:
      "A full-stack AI-powered platform that analyzes resumes, identifies skill gaps, matches job descriptions, and provides ATS-optimized improvement suggestions. Includes AI-generated interview questions, secure JWT authentication, and automated resume processing for enhanced career preparation.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google Gemini API", "Puppeteer"],
    highlights: ["Resume Analysis", "Interview Question Generator", "ATS Optimization"],
    liveUrl: "https://gen-ai-resume-analyzer-interview-pr.vercel.app/login",
    githubUrl: "https://github.com/avinashkumar014/-GenAI-Resume-Analyzer-Interview-Prep-System",
  },
   {
    title: "ResuMint",
    description:
      "A full-stack MERN application that helps users create professional resumes using AI-powered content suggestions, customizable templates, and real-time preview. Features secure authentication, resume export, and responsive design for seamless user experience.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Tailwind CSS"],
    highlights: ["AI Content Generation", "Resume PDF Export", "Responsive UI"],
    liveUrl: "https://my-frontend-11e2.onrender.com/",
  },
  {
    title: "Employee Management System",
    description:
      "A comprehensive web application for managing employee records with secure JWT authentication, an intuitive admin dashboard, and performance tracking modules. Designed to streamline HR workflows and improve organizational efficiency.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    highlights: ["Secure Authentication", "Admin Dashboard", "Performance Tracking"],
    liveUrl: "https://employee-management-system-kbws.vercel.app/",
    githubUrl: "https://github.com/avinashkumar014/Employee-Management-System",
  },
  {
    title: "Smart Property Booking Platform",
    description:
      "A full-stack MERN application enabling seamless property discovery and booking with role-based access control for admins, owners, and tenants. Features a responsive UI with advanced search, filtering, and booking management.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "REST API", "Tailwind CSS"],
    highlights: ["Role-Based Access", "Booking Management", "Responsive UI"],
    githubUrl: "https://github.com/avinashkumar014/Smart-Property-Booking-Platform",
    previewImage: "/smart-property-login.svg",
  },
];

const clientProjects = [
  {
    title: "Samadhan Patra Foundation",
    description:
      "A nonprofit organization website representing a Section 8 foundation working across education, sustainable development, farmer welfare, and community empowerment.",
    tech: ["React.js", "Responsive UI", "Nonprofit Website"],
    highlights: ["Education Initiatives", "Community Empowerment", "Farmer Welfare"],
    liveUrl: "https://samadhan-patra-foundation.vercel.app/",
    githubUrl: "https://github.com/avinashkumar014/samadhan-patra-foundation",
  },
  {
    title: "ClinicSaathi",
    description:
      "A smart clinic web platform focused on making clinic visits and patient care simpler through a modern, patient-friendly experience.",
    tech: [],
    highlights: ["Smart Clinic Platform", "Patient-Focused Experience", "Responsive Design"],
    liveUrl: "https://clinic-saathi-deployed1.vercel.app/",
    githubUrl: undefined,
  },
  {
    title: "MediCare Pharmacy",
    description:
      "A modern and responsive online medical store with medicine catalogs, healthcare products, prescription uploads, premium UI design, and smooth animations.",
    tech: ["React.js", "Responsive UI", "Animations"],
    highlights: ["Medicine Catalogue", "Prescription Upload", "Healthcare Products"],
    liveUrl: "https://medi-care-pharmacy-nu.vercel.app",
    githubUrl: "https://github.com/avinashkumar014/MediCare-Pharmacy",
  },
  {
    title: "Aastha Dairy",
    description:
      "A premium six-page dairy business website featuring an interactive product catalogue, infrastructure gallery, smooth animations, and contact enquiry functionality.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    highlights: ["Product Catalogue", "Infrastructure Gallery", "Enquiry System"],
    liveUrl: "https://aastha-dairy-milk-processing.vercel.app",
    githubUrl: "https://github.com/avinashkumar014/AASTHA-DAIRY-MILK-PROCESSING",
  },
  {
    title: "RK PrintHub",
    description:
      "A modern business website for RK PRONTER showcasing printing services, products, and business offerings with clean navigation and a responsive cross-device experience.",
    tech: ["CSS", "Responsive Design", "Business Website"],
    highlights: ["Printing Services", "Product Showcase", "Business Portfolio"],
    liveUrl: "https://rk-print-hub.vercel.app",
    githubUrl: "https://github.com/avinashkumar014/RKPrintHub",
  },
  {
    title: "MS Infotech Engineering",
    description:
      "A professional construction company website highlighting steel structure services, completed projects, company information, and contact details through a clean responsive interface.",
    tech: ["React.js", "Responsive UI", "Service Showcase"],
    highlights: ["Construction Services", "Project Showcase", "Company Profile"],
    liveUrl: "https://ms-infotech-engineering.vercel.app",
    githubUrl: "https://github.com/avinashkumar014/MS-Infotech-Engineering",
  },
  {
    title: "Trimurti AgroTech",
    description:
      "A modern web platform showcasing a trusted agricultural and tractor components manufacturer, including product ranges, manufacturing capabilities, company profile, and gallery.",
    tech: ["TypeScript", "Responsive UI", "Product Showcase"],
    highlights: ["Product Catalogue", "Manufacturing Gallery", "Company Profile"],
    liveUrl: "https://trimurti-agro-tech.vercel.app",
    githubUrl: "https://github.com/avinashkumar014/Trimurti-AgroTech",
  },
];

export default function Projects() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="projects" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-gradient">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors group">
              {p.liveUrl ? (
                <div className="h-48 bg-secondary overflow-hidden">
                  <iframe
                    src={p.liveUrl}
                    title={`${p.title} live preview`}
                    className="h-full w-full border-0"
                    loading="lazy"
                  />
                </div>
              ) : p.previewImage ? (
                <div className="h-48 bg-secondary overflow-hidden">
                  <img
                    src={p.previewImage}
                    alt={`${p.title} login screen`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="h-48 bg-secondary flex items-center justify-center text-muted-foreground text-sm">
                  Project Preview
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.highlights.map((h) => (
                    <Badge key={h} className="text-xs">{h}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs font-normal">{t}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.liveUrl ? (
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" /> View Project
                      </a>
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" className="gap-2" disabled>
                      <ExternalLink className="h-3 w-3" /> View Project
                    </Button>
                  )}
                  {p.githubUrl && (
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3 w-3" /> GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Client <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

          <div className="grid md:grid-cols-2 gap-8">
            {clientProjects.map((project) => (
              <div
                key={project.title}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors group"
              >
                <div className="h-48 bg-secondary overflow-hidden">
                  <iframe
                    src={project.liveUrl}
                    title={`${project.title} live preview`}
                    className="h-full w-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <Badge className="mb-4">Client Project</Badge>
                  <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.highlights.map((highlight) => (
                      <Badge key={highlight} className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                  {project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((technology) => (
                        <Badge key={technology} variant="outline" className="text-xs font-normal">
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" /> View Project
                      </a>
                    </Button>
                    {project.githubUrl && (
                      <Button asChild variant="outline" size="sm" className="gap-2">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3" /> GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
