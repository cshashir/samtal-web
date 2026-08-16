// Server component — no "use client"
import Link from "next/link";
import SamtalLogo from "../components/SamtalLogo";
import { posts } from "./posts";

function tagColor(tag: string) {
  if (tag === "Research") return "bg-purple-100 text-purple-700";
  if (tag === "Founder Story") return "bg-teal-100 text-teal-700";
  return "bg-blue-100 text-blue-700";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export const metadata = {
  title: "Blog – Samtal",
  description:
    "Research-backed stories and insights for parents navigating children's screen time.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <SamtalLogo className="w-10 h-10 rounded-lg" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
              Samtal
            </span>
          </Link>
          <Link
            href="/"
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-full font-medium hover:shadow-lg transition-shadow text-sm"
          >
            Join Early Access
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Research &amp; Insights
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6 leading-tight">
            Stories for parents,<br />backed by science
          </h1>
          <p className="text-xl text-gray-600">
            We dig into the research so you don&apos;t have to — and translate
            it into practical guidance for real family life.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto grid gap-8">
          {posts.filter((post) => !post.hidden).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block bg-white rounded-3xl border border-blue-100 p-8 hover:shadow-xl hover:border-blue-200 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${tagColor(post.tag)}`}
                >
                  {post.tag}
                </span>
                <span className="text-sm text-gray-400">
                  {formatDate(post.date)} · {post.readMin} min read
                </span>
              </div>
              <h2 className="text-2xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
              <div className="mt-6 flex items-center gap-2 text-blue-600 font-medium text-sm">
                Read article
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Want early access to Samtal?
          </h2>
          <p className="text-gray-600 mb-8">
            Join families already on the waitlist and be the first to experience
            AI-powered screen time coaching.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all"
          >
            Join Early Access
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-blue-900 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <SamtalLogo className="w-8 h-8 rounded-lg" />
          <span className="text-white font-bold text-xl">Samtal</span>
        </div>
        <p className="text-blue-300 text-sm">© 2026 Samtal. Building better digital families.</p>
      </footer>
    </div>
  );
}
