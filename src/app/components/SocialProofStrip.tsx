"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Shield, TrendingUp } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function SocialProofStrip() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    supabase
      .from("early_access_signups")
      .select("*", { count: "exact", head: true })
      .then(({ count: n }) => setCount(n ?? 0));
  }, []);

  return (
    <section className="py-8 px-6 bg-blue-50 border-y border-blue-100">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
        {count !== null && count > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-blue-900">{count}+</div>
              <div className="text-sm text-gray-500 mt-0.5">families on the waitlist</div>
            </motion.div>
            <div className="hidden sm:block w-px h-10 bg-blue-200" />
          </>
        )}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { Icon: Shield, label: "IIT Bombay Alumni" },
            { Icon: TrendingUp, label: "Research-Backed" },
            { Icon: Heart, label: "Privacy-First" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-blue-700">
              <Icon className="w-5 h-5" />
              <span className="text-sm font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
