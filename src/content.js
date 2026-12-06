export const routeMeta = {
  '/': ['Websites, E-commerce & Web Apps', 'Techie Amigoes designs and builds fast, accessible websites, e-commerce stores, and custom web applications for ambitious businesses and founders.'],
  '/services': ['Web Design, E-commerce & App Services', 'Website development, e-commerce storefronts, custom web applications, UI/UX design, maintenance, and technical SEO tailored to your business goals.'],
  '/about': ['About Us', 'Meet the approach behind Techie Amigoes: thoughtful UX design, practical web engineering, and transparent communication from discovery to launch.'],
  '/work': ['Our Work & Design Concepts', 'Explore three clearly labelled fictional concepts for business websites, e-commerce storefronts, and custom web applications.'],
  '/contact': ['Start a Project', 'Tell Techie Amigoes about your project. Prepare an enquiry brief or schedule a conversation around your goals, scope, and timeline.'],
  '/insights': ['Insights & Resources', 'Practical guides for businesses planning a new website, storefront redesign, or digital product strategy.'],
  '/privacy': ['Privacy Policy', 'How website enquiries and technical information are handled by Techie Amigoes.'],
  '/terms': ['Terms & Conditions', 'Information about using the Techie Amigoes website and scoping project work.'],
};

export const services = [
  ['website-development', 'Website Design & Development', 'Website Development', 'Conversion-focused, fast, and responsive websites designed to explain what you do clearly and turn visitors into enquiries.', 'For businesses needing a credible, lead-generating online presence', 'Content strategy;Responsive interface design;Accessible navigation;Performance-focused development;Launch review and handover'],
  ['ecommerce', 'E-commerce Development', 'E-commerce Solutions', 'Clean, mobile-friendly online storefronts engineered to make browsing effortless, showcase products clearly, and simplify checkout.', 'For retail brands launching or upgrading online sales', 'Storefront design;Product catalogue planning;Mobile shopping journeys;Payment integration scoping;Store management guidance'],
  ['web-applications', 'Web Application Development', 'Web Applications', 'Custom web applications and internal dashboards built around your exact workflows, users, and operational requirements.', 'For teams outgrowing spreadsheets or off-the-shelf tools', 'Workflow discovery;Dashboard design;Data architecture planning;Access requirements;Responsive development'],
  ['ui-ux-design', 'UI/UX Design', 'UI/UX Design', 'Research-informed user flows, wireframes, and interface systems that reduce friction and make digital products intuitive to use.', 'For founders and product teams validating or refining UX', 'Audience and journey mapping;Wireframes;Responsive visual design;Component specifications;Design handover'],
  ['maintenance', 'Website Maintenance & Support', 'Website Maintenance', 'Proactive updates, technical reviews, and dependable ongoing care so your website stays fast, secure, and up to date.', 'For live sites that need steady care beyond launch day', 'Website review;Agreed maintenance scope;Content improvements;Backup responsibility planning;Support process'],
  ['seo-digital-growth', 'SEO & Digital Growth', 'SEO & Digital Growth', 'Clean site architecture, structured metadata, Core Web Vitals optimization, and content planning that help customers find you.', 'For businesses ready to turn organic search into steady leads', 'Site structure;Descriptive metadata;Sitemaps and canonicals;Performance improvements;Content planning'],
].map(([slug, title, short, description, audience, items]) => ({
  slug,
  title,
  short,
  description,
  audience,
  items: items.split(';'),
}));

export const projects = [
  {
    slug: 'forma',
    name: 'Forma',
    category: 'Business Website',
    focus: 'Editorial clarity & low-friction enquiry flow',
    description: 'A calm, architectural studio website structured to build credibility and guide prospects smoothly to a consultation enquiry.',
    brief: 'Explore how an interiors practice could present its philosophy and spaces through a calm, editorial website.',
    approach: 'Cool whites, blue accents, architectural shapes and generous spacing give the work room to breathe. A short navigation keeps the journey from discovery to enquiry clear.',
    items: ['Editorial homepage', 'Studio introduction', 'Project storytelling', 'Responsive enquiry journey'],
  },
  {
    slug: 'everyday',
    name: 'Everyday',
    category: 'E-commerce Store',
    focus: 'Curated browsing & mobile-first product discovery',
    description: 'A considered homewares storefront concept designed to highlight product craft and keep mobile shopping straightforward.',
    brief: 'Imagine a homewares storefront where a small collection feels curated and easy to browse.',
    approach: 'Blue and white tones and sculptural product compositions create a distinctive shopping direction. Simple categories and useful product information support confident decisions.',
    items: ['Collection presentation', 'Mobile shopping concept', 'Product information planning', 'Checkout journey concept'],
  },
  {
    slug: 'orbit',
    name: 'Orbit',
    category: 'Web Application',
    focus: 'Calm workspace hierarchy & scannable progress metrics',
    description: 'A focused project workspace concept built to surface priorities, timelines, and team progress without visual clutter.',
    brief: 'Explore a workspace for a small team that needs a clear view of work in progress.',
    approach: 'A compact sidebar, legible hierarchy and restrained data visualisation separate everyday actions from supporting information.',
    items: ['Dashboard architecture', 'Project navigation', 'Task overview', 'Responsive application interface'],
  },
];

export const steps = [
  ['Discover', 'We align on your business goals, target audience, core features, and project priorities before writing a line of code.', 'Written scope & roadmap'],
  ['Design', 'We map user journeys, create wireframes, and refine visual layouts with your feedback until every screen feels clear.', 'Interactive UI direction'],
  ['Develop', 'We build fast, accessible, responsive code tested across desktop and mobile viewports—with clean structure for SEO.', 'Tested staging build'],
  ['Launch & Grow', 'We handle launch checks, hand over documentation clearly, and support ongoing updates as your business evolves.', 'Launch checklist & support'],
];

export const questions = [
  ['How much does a project cost?', 'Cost depends on the pages, design complexity, features, and integrations you need. We discuss your goals and agree on a clear written scope and quotation before work begins.'],
  ['How long does a website or app take to build?', 'Timing depends on scope, content readiness, and feedback speed. We set realistic milestones together during discovery so you know what to expect at every stage.'],
  ['Can you redesign or improve an existing website?', 'Yes. Share your current site and goals—we review its structure, speed, and UX before recommending what to keep, refine, or rebuild.'],
  ['Will I be able to update the website myself after launch?', 'Yes, when content editing is part of your requirements. We plan a suitable management setup and provide clear handover guidance so your team stays in control.'],
  ['How do I start a project or request a quote?', 'Use our contact form or email techieamigoes@gmail.com with your goals, preferred service, and rough timeline. We reply within 1 business day with clear next steps.'],
];

export const articles = [
  {
    slug: 'professional-website',
    title: 'Why Every Growing Business Needs a Professional Website',
    category: 'Business & Strategy',
    time: 4,
    excerpt: 'Give your business a useful digital home, with a clear message and an easy next step.',
    sections: [
      ['A place shaped around your customers', 'Social channels help people discover you. A dedicated website gives you more control over your message, navigation and presentation. Start with what customers repeatedly ask: what you do, who it is for and how to get in touch.'],
      ['Make trust easy to build', 'Clear services, accurate contact information and authentic work help visitors evaluate your business. A polished interface supports that message, but useful content and honest claims do the heavier lifting.'],
      ['Give every page a purpose', 'A service page might lead to an enquiry. A product page might help someone compare options. Decide what a visitor needs at each point and make the action easy to find.'],
      ['Plan for life after launch', 'Keep information current and assign responsibility for updates. A modest website that is maintained can serve customers better than a larger site with outdated content.'],
    ],
  },
  {
    slug: 'design-mistakes',
    title: 'Website Design Mistakes That Can Cost You Customers',
    category: 'Design & Experience',
    time: 5,
    excerpt: 'The small points of friction that make a good business harder to choose, and where to start fixing them.',
    sections: [
      ['An unclear first impression', 'Visitors should quickly understand what your business offers. Replace vague headlines with concrete language and put your most useful message near the top of the page.'],
      ['Too many competing actions', 'If everything looks urgent, nothing feels obvious. Choose a primary action for each page and give it a consistent visual treatment.'],
      ['Mobile as an afterthought', 'Check navigation, form labels, touch targets and long headings at narrow widths. A layout that fits is only the first step; the task should remain easy to complete.'],
      ['Readability and accessibility', 'Use meaningful headings, sufficient text contrast and visible keyboard focus. Label fields clearly and explain errors near the action that caused them.'],
      ['Forgetting performance', 'Large media and unnecessary scripts can make a site feel slow. Use appropriately sized assets and reserve space for media to keep the layout stable.'],
    ],
  },
  {
    slug: 'ecommerce-strategy',
    title: 'E-commerce vs. Traditional Business: Choosing the Right Digital Strategy',
    category: 'E-commerce',
    time: 4,
    excerpt: 'Start with your customers and operations before choosing how to sell online.',
    sections: [
      ['Start with how people buy', 'Some customers need advice before purchasing. Others already know what they want. Understand whether a catalogue, enquiry flow or complete checkout best serves that behaviour.'],
      ['Map the work behind each order', 'Stock, payments, fulfilment, returns and support shape a store. Document the process before choosing tools and decide who owns each stage.'],
      ['Connect physical and digital channels', 'A website can support a physical business with product information, appointment enquiries or local collection. You do not need to move every part of the business online at once.'],
      ['Build a manageable first version', 'Start with a clear range and the essentials customers need. Review actual questions and your operating capacity before adding more functionality.'],
    ],
  },
];
