"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Heart,
  Shield,
  MessageCircle,
  Mail,
  Scale,
  X,
  Users,
  TrendingUp,
  Sparkles,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

// ─── Early Access Modal ───────────────────────────────────────────────────────

function EarlyAccessModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase
      .from("early_access_signups")
      .insert([{ email, source: "website" }]);

    if (error) {
      if (error.code === "23505") {
        // Unique violation — already registered
        setStatus("success"); // treat as success so they don't wonder
      } else {
        setStatus("error");
        setErrorMsg("Something went wrong. Please try again.");
      }
    } else {
      setStatus("success");
    }
  };

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4"
        onClick={onClose}
      >
        {/* Modal card */}
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="bg-white rounded-3xl p-8 md:p-10 w-full max-w-md shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>

          {status === "success" ? (
            <div className="text-center py-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </motion.div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">You're on the list!</h3>
              <p className="text-gray-600">
                We'll reach out to{" "}
                <span className="font-medium text-blue-700">{email}</span> as
                soon as early access opens.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-500 rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-1">
                  Join Early Access
                </h3>
                <p className="text-gray-600">
                  Be among the first families to experience Samtal. No spam —
                  just a heads-up when we're ready.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="ea-email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Your email
                  </label>
                  <input
                    id="ea-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg("");
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-gray-900 placeholder-gray-400 transition"
                    disabled={status === "loading"}
                    autoFocus
                  />
                  {errorMsg && (
                    <p className="mt-1.5 text-sm text-red-500">{errorMsg}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                  whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving your spot…
                    </>
                  ) : (
                    <>
                      Get Early Access
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-center text-gray-400">
                  We respect your privacy. Unsubscribe any time.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Modal */}
      {modalOpen && <EarlyAccessModal onClose={() => setModalOpen(false)} />}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
              Samtal
            </span>
          </motion.div>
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
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-blue-900 via-purple-700 to-teal-600 bg-clip-text text-transparent">
              Screen time affecting your child's behavior?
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
              Our approach where most parenting apps get it <span className="text-purple-600 italic underline decoration-purple-400 decoration-2">Wrong!!!</span>
            </h2>
          </motion.div>

          {/* Problem Box */}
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

          {/* Philosophy Box */}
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
                Samtal is built on a different philosophy - one that treats you as your child's guide, not their police officer.
              </p>
            </div>
          </motion.div>

          {/* Three Pillars */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <Sparkles className="w-10 h-10" />,
                title: "Mentorship, not Monitoring",
                items: ["Growth Goals", "Digital Wellbeing"]
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Data as a Bridge, not Weapon",
                items: ["Behavioral Insights", "Sleep Cycle"]
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Connection over Control",
                items: ["Child Mindset", "AI Coaching"]
              }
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
                <h3 className="text-xl font-bold mb-4 text-blue-900">{pillar.title}</h3>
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

          {/* Quote Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
          >
            <div className="flex items-start gap-4">
              <MessageCircle className="w-8 h-8 text-blue-700 flex-shrink-0 mt-1" />
              <div>
                <p className="text-lg md:text-xl text-blue-900 leading-relaxed mb-4">
                  Other apps count hours. Samtal reads patterns - across days and weeks - coaching you daily on how to respond. Because excessive screen time is usually a symptom, not the problem itself. The real work happens between you and your child.
                </p>
                <div className="flex items-center gap-2 text-blue-700">
                  <Users className="w-5 h-5" />
                  <Heart className="w-5 h-5" />
                </div>
              </div>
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
              Coming Soon
            </h2>
            <p className="text-xl text-gray-700">
              AI-powered insights that understand your child's digital world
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
                Our AI analyzes screen time patterns to provide actionable insights that help you have better conversations with your child.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {["Activity Patterns", "Mood Tracking", "Content Insights", "Conversation Starters"].map((feature) => (
                  <div key={feature} className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full mx-auto mb-8 flex items-center justify-center">
              <span className="text-5xl font-bold text-white">S</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900">
              Built by a parent, for parents
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              As an IIT Bombay alumnus, researcher, and parent, I experienced firsthand the challenges of navigating children's screen time in the digital age. Samtal was born from a simple belief: technology should help families connect, not divide them.
            </p>
            <p className="text-lg text-gray-600">
              We're building tools that respect both children's autonomy and parents' concerns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-700">
              Have questions? Want to join our early access? We'd love to hear from you.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-blue-100"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-blue-900">Email Us</h3>
                <a
                  href="mailto:samtalapp.tech@gmail.com"
                  className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Mail className="w-6 h-6" />
                  samtalapp.tech@gmail.com
                </a>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-blue-900">Follow Us</h3>
                <div className="flex gap-3">
                  {/* YouTube */}
                  <a
                    href="http://www.youtube.com/@samtal_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Samtal on YouTube"
                    className="p-3 bg-blue-100 rounded-full hover:bg-red-100 hover:text-red-600 text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                  {/* X / Twitter */}
                  <a
                    href="https://x.com/samtal_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Samtal on X"
                    className="p-3 bg-blue-100 rounded-full hover:bg-gray-200 hover:text-gray-900 text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/samtal_app"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Samtal on Instagram"
                    className="p-3 bg-blue-100 rounded-full hover:bg-pink-100 hover:text-pink-600 text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Samtal</span>
            </div>
            <p className="text-blue-200 text-sm">
              © 2025 Samtal. Building better digital families.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
