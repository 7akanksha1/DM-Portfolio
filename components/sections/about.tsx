"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Rocket, Target, TrendingUp } from "lucide-react";

const timeline = [
  {
    year: "2025 - 2026",
    title: "Digital Marketing Program - Kraftshala",
    description:
      "Currently learning advanced digital marketing concepts including SEO, paid advertising, analytics, and performance marketing through hands-on projects and industry-focused training.",
    icon: GraduationCap,
  },
  {
    year: "2022 - 2025",
    title: "Bachelor's in Computer Applications (BCA)",
    description:
      "Completed undergraduate studies at GNSU, building a foundation in programming, web development, databases, and computer science fundamentals.",
    icon: Target,
  },
  {
    year: "2019 - 2021",
    title: "Intermediate (PCM) - State Board",
    description:
      "Studied Physics, Chemistry, and Mathematics at Shershah College under the State Board, developing analytical and problem-solving skills.",
    icon: Rocket,
  },
  {
    year: "2018 - 2019",
    title: "10th (Matriculation) - CBSE Board",
    description:
      "Completed secondary education at ABR Foundation School under the CBSE Board, establishing a strong academic foundation.",
    icon: TrendingUp,
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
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
            About Me
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance"
          >
            Aspiring Digital Marketing
            <span className="gradient-text"> Professional</span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="glass rounded-3xl p-8 md:p-10">
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                I&apos;m a passionate digital marketer with a keen interest in
                understanding how businesses grow online. My journey started
                with curiosity about how brands connect with their audiences in
                the digital space.
              </p>

              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                Currently, I&apos;m experimenting with{" "}
                <span className="text-foreground font-medium">
                  SEO strategies
                </span>
                , running{" "}
                <span className="text-foreground font-medium">
                  Meta Ads and Google Ads campaigns
                </span>
                , and developing{" "}
                <span className="text-foreground font-medium">
                  content strategies
                </span>{" "}
                that drive meaningful engagement and conversions. I have also
                worked on
                <span className="text-foreground font-medium">
                  {" "}
                  E-commerce marketing case studies projects and live SEO campaigns
                </span>
                as part of my hands-on learning experience.
              </p>

              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                I believe in data-driven decision making and continuously
                explore new tools, trends, and techniques to stay ahead in this
                fast-evolving digital landscape. My goal is to help businesses
                achieve measurable growth through strategic and
                performance-focused digital marketing.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                {[
                  { value: "4", label: "Run Live Campaigns" },
                  { value: "4", label: "Case Projects" },
                  { value: "100%", label: "Dedication" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl md:text-3xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-8 text-center lg:text-left">
              My Learning Journey
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.15 }}
                  className="relative pl-16 pb-8 last:pb-0"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    className="absolute left-0 w-12 h-12 rounded-full glass flex items-center justify-center glow-primary"
                    whileHover={{ scale: 1.1 }}
                  >
                    <item.icon className="w-5 h-5 text-primary" />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    className="glass rounded-2xl p-5 hover:shadow-lg transition-shadow"
                    whileHover={{ y: -5 }}
                  >
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {item.year}
                    </span>
                    <h4 className="text-lg font-semibold mt-3 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
