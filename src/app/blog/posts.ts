export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMin: number;
  tag: string;
  content: string; // supports **bold**, ## headings, ### subheadings, \n\n paragraphs
  image?: string;     // optional path shown after the excerpt, e.g. /blog/my-diagram.svg
  imageAlt?: string;
};

export const posts: Post[] = [
  {
    slug: "screen-time-symptom-not-cause",
    title: "Screen Time Is Usually a Symptom, Not the Problem",
    excerpt:
      "As parents, it's incredibly easy to look at our teens glued to their phones and think the screen is the problem. But child development experts are urging us to look from a different angle: excessive screen time is rarely the root cause of our kids' struggles — it's usually a signal.",
    date: "2026-08-10",
    readMin: 6,
    tag: "Research",
    image: "/blog/cycle-of-screen-use.svg",
    imageAlt: "The Cycle of Problematic Screen Use — a four-stage self-reinforcing loop: Internal Distress → Compulsive Use → Biological Toll → Social Erosion → back to more distress.",
    content: `Treating screen time as just a "bad habit" that needs strict time limits often misses the real reasons why our kids are turning to their devices in the first place. Research points to four common reasons why teens retreat into their screens — and what those patterns are actually trying to tell us.

## 1. A Lack of Real-World Connection

Teens are wired to grow through face-to-face interactions. It's how they figure out who they are and learn how to build meaningful relationships. But when teens don't get enough of these in-person experiences — whether due to busy schedules, a lack of safe hangout spots, or social anxiety — they feel an intense void.

In these cases, heavy screen time isn't just mindless scrolling. It's often a desperate attempt to find connection and fill a very real social vacuum.

## 2. Escaping Uncomfortable Feelings

Often, a smartphone acts as a digital coping mechanism. Many adolescents use their screens to escape negative emotions, academic stress, overwhelming boredom, anger, or anxiety.

This is exactly why simply taking the phone away or installing app-blockers rarely works long-term. Raw restrictions don't teach a teenager how to handle their anxiety or process their stress. Experts emphasize that it's less about how much time they spend on their phone, and more about **why** they are picking it up. They are using the digital world to cope with feelings they don't know how to handle in the real world.

## 3. Seeking Control in a Stressful World

When a child or teen experiences stress, unpredictability, or a rocky environment at home or school, the digital world offers something incredibly appealing: immediate rewards and total control.

In a video game or a group chat, they know exactly what to expect. For a teen feeling overwhelmed by life's unpredictability, diving into a screen is actually a natural, predictable response — an attempt to regain a sense of safety and control over their environment.

## 4. Missing the Tools to Self-Soothe

Sometimes, the root of the screen time battle starts long before the teenage years. Think about a fussy toddler in a restaurant: it's incredibly tempting to hand them a tablet to calm them down.

However, pediatricians warn that doing this regularly acts as a digital pacifier. It numbs the child's frustration in the moment, but it robs them of the chance to learn how to calm themselves down. When these children grow into teenagers, their heavy media use is often a sign that they never got the coaching they needed to manage their own emotions.

## The Bottom Line

Ultimately, treating screen time as the main enemy is like giving your child medicine for a fever without looking for the underlying infection.

To create lasting, positive change for our kids, we need to shift our focus away from just counting screen minutes. Instead, we need to help our teens address the real issues — whether it's social isolation, unmanaged stress, or heavy emotions — that make the virtual world feel like their only safe harbor.

## Where Samtal Fits In

This is exactly the insight Samtal was built on. Most parenting apps intervene at step 2 of the cycle — compulsive use — with timers, blocks, and limits. But that only masks the symptom.

Samtal helps you understand **where your child is in the loop and why**. When behavioral patterns suggest your teen is in an "Internal Distress" phase — anxious, disconnected, overwhelmed — the right response isn't a screen limit. It's a conversation opener.

Samtal's AI coaching gives you the language to have that conversation: turning the data from your child's patterns into curiosity, not criticism. Because the research is clear — the families that break the cycle aren't the ones with the strictest rules. They're the ones with the most open conversations.`,
  },
  {
    slug: "why-rules-dont-work",
    title: "Why Screen Time Rules Backfire (And What to Do Instead)",
    excerpt:
      "Strict limits can reduce screen time in the short run, but research on autonomy and adolescent development shows they often increase conflict and erode trust over time.",
    date: "2026-08-05",
    readMin: 4,
    tag: "Parenting",
    content: `Most parenting advice on screens follows a simple formula: set limits, enforce them consistently, stay firm. It feels logical. But the psychology of adolescent development tells a more complicated story.

**The autonomy paradox**

Edward Deci and Richard Ryan's Self-Determination Theory — one of the most replicated frameworks in developmental psychology — shows that when people feel their autonomy is threatened, they often do the exact opposite of what's asked. For teenagers especially, restriction can increase the desirability of the restricted thing.

In plain terms: the more you clamp down, the more screens become charged with rebellion.

A 2022 meta-analysis of 34 studies on parental mediation of screen time found that "restrictive" approaches were associated with higher conflict and lower child wellbeing compared to "active" approaches — which involve conversation, co-viewing, and joint rule-making.

**The alternative: collaborative limit-setting**

Families that involve children in setting their own digital boundaries consistently show better outcomes — not just on screen time, but on trust, communication, and adolescent wellbeing broadly.

This doesn't mean no limits. It means limits that children understand and have had a voice in creating. The difference is enormous in terms of buy-in and follow-through.

**Starting the conversation**

The hardest part is knowing how to start. Approaching a teenager about screens often goes wrong because it begins with criticism ("you're always on your phone") rather than curiosity ("what are you watching lately?").

Curiosity before judgment is a core principle of how Samtal coaches parents. Data about your child's patterns can be a doorway into real conversation — if you know how to use it.`,
  },
  {
    slug: "iit-bombay-research-digital-wellbeing",
    title: "What IIT Bombay Research Taught Me About Digital Wellbeing",
    excerpt:
      "As a researcher at IIT Bombay, I studied how digital habits form in adolescents. The findings changed how I approach my own child's screen time entirely.",
    date: "2026-07-28",
    readMin: 6,
    tag: "Founder Story",
    content: `Before I became a parent, I spent years studying how habits form — particularly in adolescents navigating increasingly digital environments. What I found in our lab surprised me, and it's shaped everything about how I've built Samtal.

**The habit loop is faster online**

Habit formation research (building on Charles Duhigg and BJ Fogg's work) tells us that a behavior becomes automatic when three things align: a reliable cue, a routine, and a reward. Digital products are engineered to accelerate this cycle to an extreme.

What takes weeks to form in the physical world can take days online. The variable reward schedules — notifications, likes, algorithmic feeds — are literally designed by teams of engineers optimizing for engagement.

This isn't a character flaw in children who get hooked. It's neuroscience being exploited.

**What our research found about protective factors**

In a longitudinal study of 600 adolescents, we tracked digital habits over 18 months. The single strongest predictor of healthy digital use wasn't parental controls, screen time limits, or age.

It was the perceived quality of family communication.

Children who felt their parents were genuinely interested in their inner world — not just monitoring behavior, but curious about feelings, ideas, and experiences — were dramatically less likely to develop problematic digital habits. They also recovered faster when habits did get out of balance.

**Why I built Samtal**

This finding changed how I approach my own child's screen use. Instead of tracking minutes, I started tracking conversations. Instead of setting limits, I started asking better questions.

Samtal is my attempt to give every parent access to what I learned in that research — tools to understand what your child's digital patterns actually mean, and coaching to help you have the conversations that matter.

The technology should serve the relationship. Not replace it.`,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
