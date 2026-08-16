"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  Users,
  TrendingUp,
  Sparkles,
  X,
} from "lucide-react";
import SamtalLogo from "./SamtalLogo";
import EarlyAccessModal from "./EarlyAccessModal";
import SocialProofStrip from "./SocialProofStrip";

export default function PageClient() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {modalOpen && <EarlyAccessModal onClose={() => setModalOpen(false)} />}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <SamtalLogo className="w-10 h-10 rounded-lg" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
              Samtal
            </span>
          </motion.div>
          <div className="flex items-center gap-4">
            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              href="/blog"
              className="text-blue-700 font-medium hover:text-teal-600 transition-colors hidden sm:block"
            >
              Blog
            </motion.a>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setModalOpen(true)}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-full font-medium hover:shadow-lg transition-shadow"
            >
              Join Early Access
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-white/80 border border-blue-100 shadow-sm rounded-full px-4 py-1.5 text-sm text-blue-600 font-medium mb-8"
            >
              <SamtalLogo className="w-4 h-4" />
              <span>Samtal (समतल) · <em>even ground to rediscover each other</em></span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-blue-900 via-purple-700 to-teal-600 bg-clip-text text-transparent">
              Screen time affecting your child&apos;s behavior?
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-12 font-light">
              Stop fighting about screens, start talking about them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setModalOpen(true)}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Join Early Access
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-4 border-2 border-blue-200 text-blue-700 rounded-full font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <SocialProofStrip />

      {/* Philosophy Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900">
              Where most parenting apps get it{" "}
              <span className="text-purple-600 italic underline decoration-purple-400 decoration-2">
                wrong
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-purple-100 rounded-2xl p-4 md:p-6 mb-8 max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3">
              <X className="w-6 h-6 text-purple-700" />
              <p className="text-lg md:text-xl font-semibold text-purple-900">
                RULES CREATE FIGHTS | BLOCKING APPS BUILDS WALLS.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-teal-50 border-2 border-teal-400 rounded-3xl p-6 md:p-8 mb-12 max-w-3xl mx-auto"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <p className="text-xl md:text-2xl text-blue-900 font-medium leading-relaxed">
                Samtal is built on a different philosophy — one that treats you
                as your child&apos;s guide, not their police officer.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <Sparkles className="w-10 h-10" />,
                title: "Mentorship, not Monitoring",
                desc: "Set growth goals alongside your child and build healthy digital habits together — through understanding, not rules.",
                items: ["Growth Goals", "Digital Wellbeing"],
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Data as a Bridge, not Weapon",
                desc: "Screen time patterns become conversation starters that help you understand what your child needs — not fuel for arguments.",
                items: ["Behavioral Insights", "Sleep Cycle"],
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Connection over Control",
                desc: "AI coaching helps you approach your child with empathy and curiosity, deepening your relationship while addressing real concerns.",
                items: ["Child Mindset", "AI Coaching"],
              },
            ].map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-6 border border-blue-100 hover:shadow-xl transition-all"
              >
                <div className="text-blue-600 mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-900">{pillar.title}</h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{pillar.desc}</p>
                <ul className="space-y-2">
                  {pillar.items.map((item) => (
                    <li key={item} className="text-gray-700 flex items-center gap-2">
                      <div className="w-2 h-2 bg-teal-500 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            {/* Comparison table */}
            <div className="rounded-3xl overflow-hidden border border-blue-100 shadow-xl">
              {/* Header row */}
              <div className="grid grid-cols-2">
                <div className="bg-purple-100 px-6 py-4 flex items-center gap-2">
                  <X className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <span className="font-bold text-purple-900 text-sm md:text-base">Other Parenting Apps</span>
                </div>
                <div className="bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-4 flex items-center gap-2">
                  <SamtalLogo className="w-5 h-5 flex-shrink-0" />
                  <span className="font-bold text-white text-sm md:text-base">Samtal</span>
                </div>
              </div>
              {/* Rows */}
              {[
                ["Counts screen hours", "Reads behavioral patterns across days & weeks"],
                ["Blocks apps and sets hard rules", "Builds healthy habits through understanding"],
                ["Creates fights and resentment", "Turns data into conversation starters"],
                ["Treats parents as police officers", "Coaches you to be your child's guide"],
                ["Reacts to symptoms", "Addresses root causes with daily AI coaching"],
              ].map(([left, right], i) => (
                <div
                  key={i}
                  className={`grid grid-cols-2 ${i % 2 === 0 ? "bg-white" : "bg-blue-50/40"}`}
                >
                  <div className="px-6 py-4 border-r border-blue-100 flex items-start gap-2.5 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded-full bg-purple-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="w-2.5 h-2.5 text-purple-700" />
                    </div>
                    {left}
                  </div>
                  <div className="px-6 py-4 flex items-start gap-2.5 text-sm text-blue-900 font-medium">
                    <div className="w-4 h-4 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Heart className="w-2.5 h-2.5 text-teal-600" />
                    </div>
                    {right}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Preview */}
      <section className="py-24 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900">
              Built for real family conversations
            </h2>
            <p className="text-xl text-gray-700">
              AI-powered insights that turn screen time data into meaningful conversations
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-3xl p-12 md:p-20 text-white text-center"
          >
            <div className="max-w-2xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Intelligent behavioral analysis
              </h3>
              <p className="text-xl opacity-90 mb-8">
                Our AI analyzes screen time patterns to provide actionable
                insights that help you have better conversations with your child.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {[
                  "Activity Patterns",
                  "Mood Tracking",
                  "Content Insights",
                  "Conversation Starters",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="bg-white/20 rounded-xl p-4 backdrop-blur-sm"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
