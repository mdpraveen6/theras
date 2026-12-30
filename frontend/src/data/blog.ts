import type { BlogPost } from "@/types";

/**
 * Article cover imagery via Unsplash (free Unsplash License):
 * - AI automation: photo-1677442136019-21780ecad995
 * - Web strategy: photo-1547658719-da2b51169166
 * - Engineering: photo-1555066931-4365d14bab8c
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "how-ai-automation-helps-small-businesses",
    title: "How AI automation helps small businesses win back their week",
    excerpt:
      "A practical look at where AI actually saves time for a small team — and where it still needs a human in the loop.",
    category: "AI Automation",
    date: "2026-11-18",
    author: "The RAS Editorial",
    sample: true,
    featured: true,
    image: "/images/insights/ai-automation.webp",
    imageAlt:
      "Abstract blue AI lettering surrounded by glowing neural connections",
    sections: [
      {
        id: "the-real-cost-of-slow-follow-up",
        heading: "The real cost of slow follow-up",
        body: [
          "A small business rarely loses customers because the offer is bad. More often, the opportunity goes cold while everyone is busy delivering the work. An enquiry arrives at 9:40 pm, gets seen the next afternoon, and by then the prospect has spoken to two competitors.",
          "The problem is not effort. It is the gap between interest and response. That gap is exactly where automation earns its keep — not by replacing judgement, but by making sure nothing waits in a queue overnight.",
        ],
      },
      {
        id: "what-ai-can-handle",
        heading: "What AI can genuinely handle",
        body: [
          "Most first-line conversations follow patterns. People ask what you do, whether you serve their industry, how much it costs, and how soon you can start. An AI agent grounded in an approved knowledge base can answer those questions in your voice, collect the details that matter, and route the conversation to the right person.",
          "The useful jobs look like this:",
          [
            "Answering common questions around the clock",
            "Qualifying budget, timeline, and fit before a call is booked",
            "Booking appointments into a calendar",
            "Sending a summary to email, Notion, HubSpot, or your CRM",
            "Following up when a lead goes quiet",
          ],
          "What it should not do is invent policies, quote final prices, or handle sensitive situations without an escalation path. The design work is deciding where the agent stops and a human takes over.",
        ],
      },
      {
        id: "where-to-start",
        heading: "Where to start without overbuilding",
        body: [
          "Start with the conversation that repeats most often. For many service businesses, that is the initial enquiry. Write down the ten questions you answer every week and the information you need before a call is useful. That document is the foundation of a good agent.",
          "Then choose one integration. A booking calendar or a CRM handoff usually delivers more value than a long list of half-connected tools. You can expand once the first workflow is reliable.",
        ],
      },
      {
        id: "keep-the-human-in-the-loop",
        heading: "Keep the human in the loop",
        body: [
          "Automation works best when it is visible. Review real conversations, refine the answers, and keep a clear path to a person. The goal is not a website that talks forever. It is a system that moves the right people to a real conversation faster.",
          "If you want to see how this could work for your business, we are happy to map it with you. The first step is usually a 30-minute conversation, not a platform decision.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-high-performing-business-website",
    title: "What makes a high-performing business website in 2026",
    excerpt:
      "Speed, clarity, and a clear next step matter more than a long list of features. Here is what we optimise for.",
    category: "Web Strategy",
    date: "2026-10-30",
    author: "The RAS Editorial",
    sample: true,
    featured: false,
    image: "/images/insights/web-strategy.webp",
    imageAlt:
      "Desktop monitor, tablet and phone showing a responsive website design in progress",
    sections: [
      {
        id: "one-job-per-page",
        heading: "One job per page",
        body: [
          "A high-performing website is not a brochure with more sections. It is a sequence of decisions. Each page should have one primary job: explain a service, prove a capability, answer an objection, or start a conversation. When everything is equally important, nothing is.",
          "Before designing a page, write down the single action you want a visitor to take. If the headline, layout, and calls to action do not point at that action, the page is working against itself.",
        ],
      },
      {
        id: "speed-is-part-of-the-message",
        heading: "Speed is part of the message",
        body: [
          "A slow site tells visitors that the business is careless before they read a word. Core Web Vitals are not an engineering hobby; they are a proxy for the experience you promise. Image compression, font discipline, sensible JavaScript, and a clean rendering strategy do more than most visual tweaks.",
          "We treat performance as a design constraint from the start. That means fewer decorative scripts, optimised images, server components where possible, and interactions that stay light on low-end phones.",
        ],
      },
      {
        id: "the-ai-layer",
        heading: "The AI layer should earn its place",
        body: [
          "Adding a chatbot because competitors have one is not a strategy. The useful question is: where do visitors hesitate, and can an approved answer move them forward? That might be a product page, a pricing object, or the point where someone tries to book a call.",
          "When the AI layer is designed around a real hesitation, it becomes part of the journey. When it is bolted on, it becomes a widget people close.",
        ],
      },
      {
        id: "measure-the-right-things",
        heading: "Measure the right things",
        body: [
          "Traffic is a vanity metric if nobody acts. Track the events that map to the business: quote requests, booked calls, WhatsApp clicks, and completed enquiries. Then review them monthly and fix the biggest drop-off before adding more pages.",
          "A good website is not finished at launch. It is a system you can improve with evidence.",
        ],
      },
    ],
  },
  {
    slug: "custom-web-applications-vs-ready-made-software",
    title: "Custom web applications vs ready-made software: an honest comparison",
    excerpt:
      "Custom software is not automatically better. A decision framework for when to build, when to buy, and when to wait.",
    category: "Engineering",
    date: "2026-10-12",
    author: "The RAS Editorial",
    sample: true,
    featured: false,
    image: "/images/insights/engineering.webp",
    imageAlt:
      "Laptop screen showing source code in a dark code editor",
    sections: [
      {
        id: "when-off-the-shelf-wins",
        heading: "When off-the-shelf is the right call",
        body: [
          "If your process is common — accounting, email marketing, basic project management — a mature product will almost always be cheaper and safer than a custom build. Those tools have solved edge cases you have not encountered yet.",
          "Buying is also the right choice when you need to test a process quickly. A subscription is a reversible experiment; custom software is a commitment.",
        ],
      },
      {
        id: "when-custom-pays-for-itself",
        heading: "When custom pays for itself",
        body: [
          "Custom software starts to make sense when the way you work is the advantage. If your team spends hours copying data between tools, if your client experience is constrained by someone else's product, or if you need a workflow no tool supports without hacks, a focused build can pay for itself.",
          "The strongest cases are narrow: one workflow, one team, one measurable outcome. Custom software is weakest when it tries to replace an entire suite at once.",
        ],
      },
      {
        id: "the-hidden-cost-of-cheap",
        heading: "The hidden cost of “cheap”",
        body: [
          "The expensive part of software is rarely the first build. It is ownership: maintenance, hosting, security updates, and the cost of changing your mind. A rushed custom build can be more expensive than a well-run subscription because you inherit every bug and every future decision.",
          "A realistic budget includes the build, a support plan, and a documented handover. If those numbers do not work, the right answer may be to wait or to simplify the scope.",
        ],
      },
      {
        id: "a-practical-decision-framework",
        heading: "A practical decision framework",
        body: [
          "Ask four questions:",
          [
            "Does an existing tool cover 80% of the workflow today?",
            "Is the remaining 20% a real competitive advantage or a preference?",
            "Can you document the process clearly enough to build it?",
            "Can you support the software after launch?",
          ],
          "If the answers point to a focused, owned workflow with a clear outcome, custom is worth exploring. If not, a better-fitting tool and a cleaner process may be the more honest recommendation.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export const blogCategories = [
  "All",
  ...Array.from(new Set(blogPosts.map((post) => post.category))),
];
