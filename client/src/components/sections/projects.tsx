import { motion } from "framer-motion";
import { ExternalLink, Star, GitFork } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

const langColors: Record<string, string> = {
  Python: "bg-blue-500",
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-400",
};

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <SiGithub className="w-5 h-5" />
            <h2 className="text-2xl sm:text-3xl font-bold" data-testid="text-projects-heading">Projects & Organizations</h2>
          </div>
          <p className="text-muted-foreground max-w-xl">
            Open-source projects spanning AI agents, financial intelligence, biotechnology, and developer tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
                data-testid={`link-project-${project.id}`}
              >
                <Card className="h-full p-4 hover-elevate transition-all duration-200 group">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                    <Badge variant="secondary">{project.category}</Badge>
                    <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                  </div>
                  <h3 className="font-semibold text-base mb-1" data-testid={`text-project-name-${project.id}`}>
                    {project.name}
                  </h3>
                  <p className="text-xs text-primary font-mono mb-2">{project.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <span className={`w-2.5 h-2.5 rounded-full ${langColors[project.language] || "bg-gray-400"}`} />
                      <span>{project.language}</span>
                    </div>
                    {project.stars !== null && (
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        <span>{project.stars}</span>
                      </div>
                    )}
                  </div>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 flex items-center justify-center gap-3 flex-wrap"
        >
          <a href="https://github.com/Josephrp" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2" data-testid="button-github-personal">
              <SiGithub className="w-3.5 h-3.5" />
              @Josephrp
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </a>
          <a href="https://github.com/FinTechTonic" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2" data-testid="button-github-fintechtonic">
              <SiGithub className="w-3.5 h-3.5" />
              FinTechTonic
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </a>
          <a href="https://github.com/Tonic-AI" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2" data-testid="button-github-tonicai">
              <SiGithub className="w-3.5 h-3.5" />
              Tonic-AI
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
