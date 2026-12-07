import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Briefcase, CalendarDays, Check, Cloud, GitBranch, GraduationCap, MapPin } from "lucide-react";

export default function Experience() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Experience & <span className="text-gradient">Education</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-12" />

        <div className="space-y-6">
          {/* Experience */}
          <div
            className={`experience-neon-card group ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: visible ? "100ms" : "0ms" }}
          >
            <div className="experience-neon-content">
              <div className="experience-neon-heading">
                <div className="experience-neon-icon">
                  <Briefcase className="h-9 w-9" strokeWidth={2.2} />
                </div>
                <div className="experience-neon-title">
                  <h3><span>Web Development Intern</span></h3>
                  <p>AD Infocom Systems <b>•</b> <span className="experience-neon-location"><MapPin className="h-5 w-5" /> Remote</span></p>
                  <div className="experience-neon-date"><CalendarDays className="h-5 w-5" /> June 2025 – August 2025</div>
                </div>
              </div>
              <ul className="experience-neon-list">
                <li><span><Check className="h-5 w-5" /></span><p>Developed and maintained responsive web applications using <strong>React</strong> and <strong>Tailwind CSS</strong></p></li>
                <li><span><Check className="h-5 w-5" /></span><p>Collaborated with the team to implement <strong>RESTful APIs</strong> and database integrations</p></li>
                <li><span><Check className="h-5 w-5" /></span><p>Gained hands-on experience with <strong>Git</strong> workflows and agile development practices</p></li>
              </ul>
            </div>

            <div className="experience-neon-art" aria-hidden="true">
              <div className="experience-dots" />
              <div className="experience-tech experience-tech-react">⚛</div>
              <div className="experience-tech experience-tech-tailwind">T</div>
              <div className="experience-tech experience-tech-git"><GitBranch className="h-7 w-7" /></div>
              <div className="experience-tech experience-tech-cloud"><Cloud className="h-7 w-7" /></div>
              <div className="experience-laptop">
                <div className="experience-laptop-screen">
                  <div className="experience-code">&lt;/&gt;</div>
                </div>
                <div className="experience-laptop-base" />
              </div>
              <div className="experience-laptop-glow" />
            </div>
          </div>

          {/* Education */}
          <div
            className={`education-neon-card group ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: visible ? "280ms" : "0ms" }}
          >
            <div className="education-neon-icon">
              <GraduationCap className="h-6 w-6" strokeWidth={2.2} />
            </div>
            <div className="education-neon-copy">
              <h3>B.Tech – Information Technology</h3>
              <p>Bundelkhand Institute of Engineering &amp; Technology, Jhansi</p>
              <span>2022 – 2026 • CGPA: 7.72</span>
              <div className="education-neon-tags">
                {["DSA", "Operating Systems", "DBMS", "Computer Networks", "Software Engineering"].map((course) => (
                  <span key={course}>{course}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
