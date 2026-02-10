import { motion } from "framer-motion";
import { MapPin, ArrowDown } from "lucide-react";
import { SiGithub, SiHuggingface, SiLinkedin, SiDiscord } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { profileData, socialLinks } from "@/lib/data";
import profileImagePath from "@assets/ogImage.jpg";

const socialIconMap: Record<string, any> = {
  github: SiGithub,
  huggingface: SiHuggingface,
  linkedin: SiLinkedin,
  twitter: FaXTwitter,
  discord: SiDiscord,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-14">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-transparent to-transparent dark:from-primary/12" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex flex-col items-center text-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary via-purple-500 to-accent rounded-full blur-md opacity-60" />
              <Avatar className="relative w-32 h-32 sm:w-40 sm:h-40 border-2 border-background">
                <AvatarImage src={profileImagePath} alt={profileData.name} />
                <AvatarFallback className="text-3xl font-bold bg-primary text-primary-foreground">JP</AvatarFallback>
              </Avatar>
            </div>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight"
              data-testid="text-hero-name"
            >
              {profileData.name}
            </motion.h1>

            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center justify-center gap-2 flex-wrap text-muted-foreground"
            >
              <span className="text-primary font-mono text-sm">@{profileData.handle}</span>
              <span className="text-border">|</span>
              <span className="text-sm font-medium">{profileData.title}</span>
            </motion.div>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              data-testid="text-hero-tagline"
            >
              {profileData.tagline}
            </motion.p>

            <motion.p
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-sm text-muted-foreground max-w-xl mx-auto"
            >
              {profileData.subtitle}
            </motion.p>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center justify-center gap-1 text-xs text-muted-foreground"
            >
              <MapPin className="w-3 h-3" />
              <span>{profileData.location}</span>
            </motion.div>
          </div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-2 flex-wrap justify-center"
          >
            {socialLinks.map((link) => {
              const Icon = socialIconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-social-${link.icon}`}
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    <span>{link.label}</span>
                  </Button>
                </a>
              );
            })}
          </motion.div>

          <motion.div
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex gap-3 pt-2"
          >
            <a href="https://hf.co/tonic" target="_blank" rel="noopener noreferrer">
              <Button className="gap-2" data-testid="button-hf-profile">
                <SiHuggingface className="w-4 h-4" />
                View HuggingFace Profile
              </Button>
            </a>
            <a href="https://discord.gg/qdfnvSPcqP" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="gap-2" data-testid="button-discord">
                <SiDiscord className="w-4 h-4" />
                Join Discord
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="pt-8"
          >
            <a href="#stats" className="text-muted-foreground transition-colors hover:text-foreground">
              <ArrowDown className="w-5 h-5 animate-bounce" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
