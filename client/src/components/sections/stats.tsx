import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export function StatsSection() {
  return (
    <section id="stats" className="py-16 sm:py-20 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="text-center p-4 rounded-md bg-card border border-card-border"
            >
              <div className="text-2xl sm:text-3xl font-bold text-primary" data-testid={`text-stat-value-${stat.label.toLowerCase().replace(/\s/g, '-')}`}>
                {stat.value}
              </div>
              <div className="text-sm font-medium mt-1" data-testid={`text-stat-label-${stat.label.toLowerCase().replace(/\s/g, '-')}`}>
                {stat.label}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
