// Server component — no "use client"
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SamtalLogo from "../../components/SamtalLogo";
import { posts, getPost } from "../posts";

export function generateStaticParams() {
  return posts.filter((p) => !p.hidden).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} – Samtal Blog`,
    description: post.excerpt,
  };
}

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

// Parse inline **bold** spans within a block of text
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={j}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

// Render content blocks: ## h2, ### h3, and paragraphs with inline **bold**
function renderContent(content: string) {
  return content.split("\n\n").map((block, i) => {
    const trimmed = block.trim();

    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={i} className="text-xl font-bold text-blue-900 mt-10 mb-3">
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={i} className="text-2xl font-bold text-blue-900 mt-12 mb-4 pb-2 border-b border-blue-100">
          {trimmed.slice(3)}
        </h2>
      );
    }

    return (
      <p key={i} className="text-gray-700 leading-relaxed text-lg mb-6">
        {renderInline(trimmed)}
      </p>
    );
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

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

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm font-medium mb-10 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All articles
        </Link>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-6">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${tagColor(post.tag)}`}>
            {post.tag}
          </span>
          <span className="text-sm text-gray-400">
            {formatDate(post.date)} · {post.readMin} min read
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight mb-8">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-xl text-gray-500 leading-relaxed mb-10 border-l-4 border-teal-400 pl-5 italic">
          {post.excerpt}
        </p>

        {/* Divider */}
        <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mb-10" />

        {/* Optional diagram / hero image */}
        {post.image && (
          <figure className="mb-10">
            {post.image.endsWith(".svg") ? (
              // next/image optimization returns 400 for SVGs — use native img instead
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.image}
                alt={post.imageAlt ?? ""}
                className="w-full rounded-2xl shadow-md border border-blue-100"
              />
            ) : (
              <Image
                src={post.image}
                alt={post.imageAlt ?? ""}
                width={post.imageWidth ?? 720}
                height={post.imageHeight ?? 480}
                className="w-full h-auto rounded-2xl shadow-md border border-blue-100"
              />
            )}
            {post.imageAlt && (
              <figcaption className="mt-3 text-sm text-gray-400 text-center italic">
                {post.imageAlt}
              </figcaption>
            )}
          </figure>
        )}

        {/* Body */}
        <div>{renderContent(post.content)}</div>
      </article>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50 border-t border-blue-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Ready to change how you talk about screens?
          </h2>
          <p className="text-gray-600 mb-8">
            Join families already on the waitlist and be among the first to
            experience Samtal.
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
