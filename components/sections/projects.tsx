"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowUpRight,
  ShoppingCart,
  Facebook,
  Search as SearchIcon,
  Globe,
} from "lucide-react";

const projects = [
  {
    title: "Meta Ads Live Campaign",

    projectUrl:
      "https://drive.google.com/file/d/1FH6SXPCWz36yS5Z_32fKQkPLZtih0_YV/view?usp=sharing",

    description: [
      "Ran a 7-day Meta Ads campaign (₹800 budget) targeting coffee lovers in Delhi.",
      "Achieved 4,068 impressions and 762 clicks, exceeding planned reach by 2×.",
      "Generated 12 Add-to-Cart conversions vs planned 7.",
      "Reduced CPC from ₹2.74 to ₹0.94 and Cost per ATC from ₹114 to ₹59.",
      "Identified Instagram as the highest-performing platform for conversions.",
      "Optimized performance by pausing high-cost creatives and reallocating budget.",
    ],

    icon: Facebook,

    tags: ["Meta Ads", "A/B Testing", "Analytics"],

    color: "from-blue-500 to-indigo-500",
  },

  {
    title: "Google Ads Campaign",

    projectUrl:
      "https://drive.google.com/file/d/1XU91D5wxiykol_YZzyom2FMOJ52RxTCf/view?usp=sharing",

    description: [
      "Executed a 7-day Google Search Ads campaign (₹800 budget) promoting T-shirt products for the fashion brand Unleavables.",
      "Achieved 3,758 impressions and 278 clicks, exceeding planned traffic targets.",
      "Generated 7 Add-to-Cart conversions compared to the planned target of 5.",
      "Improved CTR to 7.40% through high-intent keyword targeting and optimized ad copy.",
      "Reduced CPC from ₹4.32 to ₹2.88 by pausing underperforming keywords and refining bids.",
      "Continuously monitored search term performance and optimized campaign budget to maximize conversions.",
    ],

    icon: Globe,

    tags: ["Google Ads", "Search", "Conversion"],

    color: "from-emerald-500 to-teal-500",
  },

  {
    title: "ECom Sponsored Ads",

    projectUrl:
      "https://drive.google.com/file/d/1adB6AaWDdjd7Ibm52ImKSLKeAOhlAsCq/view?usp=sharing",

    description: [
      "Planned and executed a 7-day Amazon Sponsored Products campaign (₹700 budget) promoting a Queen Size Microfiber Fitted Bedsheet.",
      "Conducted competitor analysis and keyword research to identify high-intent keywords.",
      "Structured campaign with multiple ad groups and exact-match keywords.",
      "Optimized bidding strategy and placement modifiers.",
      "Improved CTR from below 0.5% to around 1.5%.",
      "Generated 2 product orders and ₹760 in revenue.",
      "Continuously monitored CTR, CPC, ACOS, and conversion rate.",
    ],

    icon: ShoppingCart,

    tags: ["Amazon Ads", "Sponsored Product", "E-commerce"],

    color: "from-orange-500 to-amber-500",
  },

  {
    title: "SEO Blog Project",

    projectUrl:
      "https://drive.google.com/file/d/1zHnxTDTzVa0XFMyE_eFgHu17zeRKbKOe/view?usp=sharing",

    blogUrl:
      "https://blog.unleavables.com/cat-clicker-training-guide/",

    description: [
      "Developed an SEO strategy for a D2C streetwear brand targeting Gen Z audiences.",
      "Conducted competitor SEO analysis and keyword research.",
      "Created a 1,200–1,500 word SEO-optimized blog.",
      "Built a content funnel strategy and backlink acquisition plan.",
      "Performed technical SEO audit and optimization planning.",
      "Defined SEO KPIs for traffic, rankings, and CTR growth.",
    ],

    icon: SearchIcon,

    tags: [
      "SEO Strategy",
      "Keyword Research",
      "On-Page",
      "Technical SEO",
      "Content Marketing",
      "Backlink Strategy",
    ],

    color: "from-purple-500 to-pink-500",
  },
];

export function ProjectsSection() {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  const containerVariants = {
    hidden: { opacity: 0 },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-primary/5 to-background" />

        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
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
            Portfolio
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg"
          >
            Real campaigns and projects that showcase my digital marketing
            skills
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
         className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -12 }}
              className={`group relative ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Glow Effect */}
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500`}
              />

              {/* Card */}
              <div className="relative glass rounded-3xl p-6 md:p-8 h-full flex flex-col transition-all duration-300 group-hover:shadow-2xl group-hover:border-primary/30 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity">
                  <project.icon className="w-full h-full" />
                </div>

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-6 shadow-lg`}
                  whileHover={{ rotate: -5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <project.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {project.description.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                {/* Blog URL */}
                {project.blogUrl && (
                  <a
                    href={project.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm font-medium mt-2 inline-block hover:underline"
                  >
                    View Published Blog →
                  </a>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6 mt-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center rounded-full border border-primary/30 hover:bg-primary hover:text-primary-foreground group/btn px-4 py-2 transition-colors"
                  >
                    View Project

                    <ArrowUpRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ProjectsSection;