"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import {
  ChevronRight,
  TrendingUp,
  ShoppingBag,
  Search,
  SearchCheck,
} from "lucide-react"

const caseStudies = [
  {
    id: 1,
    title: "Meta Ads Growth Strategy – Perfora",
    icon: TrendingUp,

    Project_Brief:
      "Developed a full-funnel Meta Ads strategy for Perfora, an oral care brand, to improve campaign efficiency, reduce CPA, and increase conversions through audience targeting, creative optimization, and upsell strategies.",

    Challenges: [
      "High customer acquisition cost (CPA)",
      "Low conversion rate from cold audiences",
      "Limited promotion of premium products and bundles",
      "Weak urgency and conversion-focused messaging",
      "Website UX friction affecting checkout and conversions",
    ],

    Strategy: [
      "Built a TOFU, MOFU, and BOFU Meta Ads funnel strategy",
      "Targeted custom, lookalike, and high-intent audiences",
      "Used video creatives for awareness and product-focused creatives for conversions",
      "Focused on retargeting, bundles, and upsell campaigns to improve AOV",
      "Optimized budget allocation toward conversion and upsell campaigns",
    ],

    result:
      "Improved campaign efficiency, engagement, and conversion performance through optimized audience targeting, retargeting, and conversion-focused creatives.",

    metrics: {
      impressions: "51.9M+",
      clicks: "876K+",
      conversions: "21,949",
      ctr: "3.2%",
      conversion_rate: "4.8%",
      cpa: "₹467",
      aov: "₹690",
    },

    key_learnings: [
      "Conversion-focused campaigns outperform awareness-heavy spending",
      "Retargeting warm audiences improves CTR and lowers CPA",
      "Bundles and upselling effectively increase AOV",
      "Trust signals and smoother UX improve conversion rates",
    ],

    color: "from-emerald-500 to-teal-500",
  },

  {
    id: 2,
    title: "E-commerce Growth Strategy – Planterie",
    icon: ShoppingBag,

    Project_Brief:
      "Developed a complete e-commerce and Amazon growth strategy for Planterie, focused on improving conversions, scaling Amazon revenue, optimizing PDPs, and strengthening D2C growth.",

    Challenges: [
      "Low online trust due to no reviews and ratings",
      "Weak website conversion and mobile UX",
      "No paid advertising presence",
      "Limited customer retention and CRM setup",
      "High competition from established brands",
    ],

    Strategy: [
      "Optimized Amazon PDPs with keyword-rich titles and creatives",
      "Built Sponsored Products, Sponsored Brands, and Display campaigns",
      "Focused on high-intent keywords and bundle positioning",
      "Suggested website UX improvements and trust elements",
      "Created retention strategies through CRM and WhatsApp funnels",
    ],

    result:
      "Improved conversion potential, customer trust, and revenue scalability through optimized PDPs and Amazon advertising.",

    metrics: {
      projected_revenue: "₹37L+",
      month_6_revenue: "₹11.6L+",
      month_6_roas: "7.8x",
      cvr_growth: "5% → 10%",
      cpc_reduction: "₹14 → ₹9",
      projected_orders: "1,667",
    },

    key_learnings: [
      "PDP optimization improves CTR and ROAS",
      "Trust-building elements improve conversions",
      "Retargeting increases campaign efficiency",
      "Bundles help increase AOV",
    ],

    color: "from-green-500 to-lime-500",
  },

  {
    id: 3,
    title: "Google Search Ads Strategy – Planterie",
    icon: Search,

    Project_Brief:
      "Developed a Google Search Ads strategy to increase high-intent traffic, improve conversions, and scale revenue through structured keyword targeting.",

    Challenges: [
      "Low brand awareness",
      "High keyword competition",
      "Limited trust signals",
      "Balancing acquisition with CPA efficiency",
    ],

    Strategy: [
      "Built segmented search campaigns",
      "Used exact and phrase match keywords",
      "Created conversion-focused ad copies and extensions",
      "Focused on gifting and delivery intent searches",
    ],

    result:
      "Improved search visibility and captured high-intent traffic through optimized keyword targeting and search campaigns.",

    metrics: {
      projected_revenue: "₹11.24L+",
      total_orders: "937",
      blended_ctr: "4.73%",
      blended_cpc: "₹17.93",
      blended_cpa: "₹448",
      total_clicks: "23,430",
    },

    key_learnings: [
      "Intent-based keyword segmentation improves efficiency",
      "Brand campaigns deliver lower CPA",
      "Ad extensions improve CTR",
      "Negative keywords reduce wasted spend",
    ],

    color: "from-blue-500 to-cyan-500",
  },

  {
    id: 4,
    title: "SEO Growth Strategy – Planterie",
    icon: SearchCheck,

    Project_Brief:
      "Developed an SEO growth strategy focused on technical SEO, backlink authority, and content optimization to improve rankings and organic visibility.",

    Challenges: [
      "Weak domain authority",
      "Missing schema markup",
      "Crawl budget issues",
      "Duplicate metadata and thin content",
      "Limited high-quality backlinks",
    ],

    Strategy: [
      "Performed technical SEO audit",
      "Optimized metadata, ALT tags, and URLs",
      "Planned backlink outreach campaigns",
      "Focused on schema implementation",
    ],

    result:
      "Improved SEO foundation and organic growth potential through technical fixes and outreach strategies.",

    metrics: {
      domain_authority: "10",
      referring_domains: "21",
      backlink_target: "80–120",
      outreach_open_rate: "40–50%",
      outreach_reply_rate: "25–35%",
    },

    key_learnings: [
      "Technical SEO impacts rankings heavily",
      "Backlinks improve authority",
      "Schema increases SERP visibility",
      "Topical relevance improves organic reach",
    ],

    color: "from-orange-500 to-amber-500",
  },
]

export function CaseStudiesSection() {
  const ref = useRef(null)

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  })

  const [activeCase, setActiveCase] = useState(0)

  return (
    <section
      id="case-studies"
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Success Stories
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Case <span className="gradient-text">Studies</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Real-world marketing challenges and how I approached solving them
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Navigation */}
          <div className="lg:col-span-1 space-y-4">
            {caseStudies.map((study, index) => (
              <motion.button
                key={study.id}
                onClick={() => setActiveCase(index)}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                  activeCase === index
                    ? "glass shadow-lg border border-primary/30"
                    : "hover:bg-secondary/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${study.color} flex items-center justify-center`}
                  >
                    <study.icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <h4
                      className={`font-semibold text-sm ${
                        activeCase === index
                          ? "text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {study.title}
                    </h4>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 transition-transform ${
                      activeCase === index
                        ? "rotate-90 text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right Content */}
          <div className="lg:col-span-2">
            <motion.div
              key={activeCase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-3xl p-6 md:p-8 lg:p-10"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${caseStudies[activeCase].color} flex items-center justify-center shadow-lg`}
                >
                  {(() => {
                    const Icon = caseStudies[activeCase].icon
                    return <Icon className="w-8 h-8 text-white" />
                  })()}
                </div>

                <h3 className="text-xl md:text-2xl font-bold">
                  {caseStudies[activeCase].title}
                </h3>
              </div>

              {/* Content */}
              <div className="space-y-8">
                {/* Project Brief */}
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    Project Brief
                  </h4>

                  <p className="text-muted-foreground leading-relaxed">
                    {caseStudies[activeCase].Project_Brief}
                  </p>
                </div>

                {/* Challenges */}
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    Challenges
                  </h4>

                  <ul className="space-y-2">
                    {caseStudies[activeCase].Challenges.map(
                      (challenge, index) => (
                        <li
                          key={index}
                          className="text-muted-foreground flex gap-2"
                        >
                          <span className="text-primary">•</span>
                          {challenge}
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {/* Strategy */}
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    Strategy
                  </h4>

                  <ul className="space-y-2">
                    {caseStudies[activeCase].Strategy.map((item, index) => (
                      <li
                        key={index}
                        className="text-muted-foreground flex gap-2"
                      >
                        <span className="text-primary">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Result */}
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    Result
                  </h4>

                  <p className="text-muted-foreground leading-relaxed">
                    {caseStudies[activeCase].result}
                  </p>
                </div>

                {/* Key Learnings */}
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    Key Learnings
                  </h4>

                  <ul className="space-y-2">
                    {caseStudies[activeCase].key_learnings.map(
                      (item, index) => (
                        <li
                          key={index}
                          className="text-muted-foreground flex gap-2"
                        >
                          <span className="text-primary">•</span>
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-border">
                  {Object.entries(caseStudies[activeCase].metrics).map(
                    ([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl md:text-3xl font-bold gradient-text">
                          {value}
                        </div>

                        <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                          {key.replace(/_/g, " ")}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CaseStudiesSection