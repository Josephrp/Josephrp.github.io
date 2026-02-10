import { motion } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { featuredDemos } from "@/lib/data";

const categoryColors: Record<string, string> = {
  NLP: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Vision: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "Medical AI": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  Reasoning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Utility: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  BioTech: "bg-green-500/10 text-green-600 dark:text-green-400",
  Training: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
};

export function DemosSection() {
  return (
    <section id="demos" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-2xl sm:text-3xl font-bold" data-testid="text-demos-heading">Featured Demos</h2>
          </div>
          <p className="text-muted-foreground max-w-xl">
            A selection of 155+ live AI demos and tools built on HuggingFace Spaces. From multilingual models to medical AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredDemos.map((demo, i) => (
            <motion.div
              key={demo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <a
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
                data-testid={`link-demo-${demo.id}`}
              >
                <Card className="h-full p-4 hover-elevate transition-all duration-200 group">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary" className={categoryColors[demo.category] || ""}>
                        {demo.category}
                      </Badge>
                      {demo.pinned && (
                        <Badge variant="outline" className="text-xs">
                          Pinned
                        </Badge>
                      )}
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                  </div>
                  <h3 className="font-semibold text-base mb-1.5" data-testid={`text-demo-title-${demo.id}`}>
                    {demo.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {demo.description}
                  </p>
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
          className="mt-8 text-center"
        >
          <a href="https://huggingface.co/Tonic/spaces" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2" data-testid="button-view-all-spaces">
              View All 155 Spaces
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
