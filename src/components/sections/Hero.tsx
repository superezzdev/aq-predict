"use client";

import { motion } from "framer-motion";
import { ArrowRight} from "lucide-react";
import { Button } from "@/components/ui/button";
import { socialLinks } from "@/lib/data";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-primary">Your Name</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Full-Stack Developer & Creator
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Button size="lg">
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Contact Me
            </Button>
          </div>
          <div className="flex gap-4 justify-center">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-accent transition-colors"
              >
                {/* Dynamically render icons - you'll need a helper */}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}