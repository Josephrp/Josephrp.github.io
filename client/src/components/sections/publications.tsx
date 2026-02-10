import { motion } from "framer-motion";
import { BookOpen, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { publications } from "@/lib/data";

export function PublicationsSection() {
  return (
    <section id="publications" className="py-16 sm:py-20 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="text-2xl sm:text-3xl font-bold" data-testid="text-publications-heading">Publications & Research</h2>
          </div>
          <p className="text-muted-foreground max-w-xl">
            Peer-reviewed research in crisis management, social media analytics, and public health.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
          {publications.map((pub, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Card className="p-4 h-full" data-testid={`publication-item-${i}`}>
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed">{pub}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 p-4 rounded-md bg-card border border-card-border max-w-4xl"
        >
          <h3 className="text-sm font-semibold mb-3">HuggingFace Articles & Posts</h3>
          <div className="space-y-2">
            <a
              href="https://huggingface.co/Tonic/activity/articles"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm text-muted-foreground"
              data-testid="link-hf-articles"
            >
              Complete Guide: Training and Inference with pi05 on Custom Datasets
            </a>
            <p className="text-xs text-muted-foreground">56 posts and 3 articles on HuggingFace covering AI research, model training, and community tools.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
