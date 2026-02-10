import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experience, education } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="w-5 h-5 text-primary" />
                <h2 className="text-2xl sm:text-3xl font-bold" data-testid="text-experience-heading">Experience</h2>
              </div>
              <p className="text-muted-foreground">
                From AI innovation to humanitarian operations.
              </p>
            </motion.div>

            <div className="space-y-1">
              {experience.map((exp, i) => (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="relative pl-6 pb-6 border-l border-border/60 last:border-l-0"
                  data-testid={`experience-item-${i}`}
                >
                  <div className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full -translate-x-[5.5px] border-2 border-primary bg-background" />
                  <div className="flex items-center gap-2 flex-wrap mb-1" data-testid={`text-experience-role-${i}`}>
                    <h3 className="font-semibold text-sm">{exp.role}</h3>
                    {exp.current && (
                      <Badge variant="default" className="text-xs">Current</Badge>
                    )}
                  </div>
                  <p className="text-primary font-mono text-xs mb-1">{exp.company}</p>
                  <p className="text-xs text-muted-foreground mb-1.5">{exp.period}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h2 className="text-2xl sm:text-3xl font-bold" data-testid="text-education-heading">Education</h2>
              </div>
              <p className="text-muted-foreground">
                International research and applied economics.
              </p>
            </motion.div>

            <div className="space-y-1">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="relative pl-6 pb-6 border-l border-border/60 last:border-l-0"
                  data-testid={`education-item-${i}`}
                >
                  <div className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full -translate-x-[5.5px] border-2 border-primary bg-background" />
                  <h3 className="font-semibold text-sm mb-0.5">{edu.degree} - {edu.field}</h3>
                  <p className="text-primary font-mono text-xs mb-1">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground">{edu.year}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8 p-4 rounded-md bg-card border border-card-border"
            >
              <h3 className="font-semibold text-sm mb-2 flex items-center gap-1.5">
                Awards & Honors
              </h3>
              <p className="text-sm text-muted-foreground">
                First Place Technology and Innovation Award
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Multiple hackathon wins: Gemini AI, Llama 2 with Clarifai, TruLens, Unhallucinate Challenge, Legal AI Challenge
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
