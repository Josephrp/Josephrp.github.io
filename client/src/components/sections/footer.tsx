import { motion } from "framer-motion";
import { SiGithub, SiHuggingface, SiLinkedin, SiDiscord } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";
import { Mail, Heart } from "lucide-react";

const links = [
  { icon: SiHuggingface, label: "HuggingFace", url: "https://hf.co/tonic" },
  { icon: SiGithub, label: "GitHub", url: "https://github.com/Josephrp" },
  { icon: SiLinkedin, label: "LinkedIn", url: "https://linkedin.com/in/josephpollack" },
  { icon: FaXTwitter, label: "Twitter/X", url: "https://twitter.com/josephpollack" },
  { icon: SiDiscord, label: "Discord", url: "https://discord.gg/qdfnvSPcqP" },
  { icon: Mail, label: "Email", url: "mailto:josephrichardpollack@gmail.com" },
];

export function FooterSection() {
  return (
    <footer className="py-12 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground"
                data-testid={`link-footer-${link.label.toLowerCase()}`}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="text-center space-y-1">
            <p className="text-sm text-muted-foreground">
              Joseph Pollack / <span className="text-primary font-mono">@Tonic</span>
            </p>
            <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
              Built with <Heart className="w-3 h-3 text-primary" /> and open-source tools
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
