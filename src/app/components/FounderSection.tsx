// Server component — no "use client" needed
import Image from "next/image";

export default function FounderSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative w-32 h-32 mx-auto mb-8">
          <Image
            src="/founder.webp"
            alt="Shashi, Founder of Samtal"
            width={128}
            height={128}
            className="rounded-full object-cover shadow-lg ring-4 ring-blue-100"
            priority
          />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900">
          Built by a parent, for parents
        </h2>
        <p className="text-xl text-gray-700 leading-relaxed mb-8">
          As an IIT Bombay alumnus, researcher, and parent, I experienced
          firsthand the challenges of navigating children&apos;s screen time in
          the digital age. Samtal was born from a simple belief: technology
          should help families connect, not divide them.
        </p>
        <p className="text-lg text-gray-600">
          We&apos;re building tools that respect both children&apos;s autonomy
          and parents&apos; concerns.
        </p>
      </div>
    </section>
  );
}
