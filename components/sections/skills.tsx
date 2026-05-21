"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Search,
  Target,
  BarChart3,
  FileSpreadsheet,
  Database,
  PieChart,
  Megaphone,
  TrendingUp,
  ShoppingCart,
} from "lucide-react";

const skills = [
  {
    name: "Meta Ads",
    description: "Facebook & Instagram Advertising",
    icon: Megaphone,
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "E-Commerce",
    description:
      "Amazon Seller Central - Sponsored Products, Sponsored Brands, Sponsored Display",
    icon: ShoppingCart,
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Google Ads",
    description: "Search, Display, Shopping Campaigns, PMax Campaign",
    icon: TrendingUp,
    color: "from-red-500 to-yellow-500",
  },
  {
    name: "SEO",
    description: "On-page, Off-page, Technical SEO",
    icon: Search,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Excel",
    description: "Data Analysis, Pivot Tables, VLOOKUP, HLOOKUP",
    icon: FileSpreadsheet,
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Tools",
    description:
      "Facebook Ads Manager, Amazon Seller Central, Google Ads Manager, Google Keyword Planner, Ahrefs, Moz, Screaming Frog, SEMrush, Google Search Console, GA4, Canva",
    icon: Target,
    color: "from-emerald-500 to-teal-500",
  },
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-primary text-sm font-medium tracking-wider uppercase"
          >
            My Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance"
          >
            Skills & <span className="gradient-text">Tools</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg"
          >
            A comprehensive toolkit for driving digital growth and measuring
            success
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
              />

              {/* Card */}
              <div className="relative glass rounded-3xl p-6 h-full transition-all duration-300 group-hover:shadow-2xl group-hover:border-primary/30">
                {/* Icon */}
                <motion.div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-5 shadow-lg`}
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <skill.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {skill.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {skill.description}
                </p>

                {/* Hover Indicator */}
                <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
