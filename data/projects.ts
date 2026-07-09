export type Project = {
  /** Short unique key, used for React list keys — e.g. "nexus-logistics" */
  slug: string;
  name: string;
  period: string; // e.g. "2026"
  stack: string[];
  summary: string;
  highlights: string[];
  /** Optional links — omit any you don't have yet */
  links?: {
    live?: string;
    repo?: string;
  };
  /** Headline metric shown as the card's stat — omit if not applicable */
  metric?: {
    value: string;
    label: string;
  };
};

/**
 * ADD NEW PROJECTS HERE.
 * The Projects section renders this array automatically —
 * drop in a new object and it appears on the site, no other changes needed.
 * Keep 3–6 highlight bullets; the first is shown as the card's lead line.
 */
export const projects: Project[] = [
  {
    slug: "nexus-logistics",
    name: "Nexus Logistics",
    period: "2026",
    stack: ["MongoDB", "Python", "Streamlit", "Docker"],
    summary:
      "A NoSQL database engine handling 350,000+ documents, redesigned around compound indexing for logarithmic-time lookups.",
    highlights: [
      "Reduced documents scanned per query by 96.8%, from 953 to 30, by replacing collection scans with compound indexes",
      "Consolidated 34 relational entities into 12 MongoDB collections, removing expensive multi-table joins through data locality",
      "Prevented lost updates in concurrent dispatch scenarios using Optimistic Concurrency Control with a version field",
      "Secured inputs against NoSQL injection with a sanitize_input() utility and $jsonSchema validation at the database level",
    ],
    metric: { value: "96.8%", label: "fewer documents scanned per query" },
  },
  {
    slug: "stock-portfolio-tracker",
    name: "Stock Portfolio Tracker",
    period: "2025",
    stack: ["PostgreSQL", "MongoDB", "Flask", "JavaScript"],
    summary:
      "A hybrid database system pairing an ACID-compliant ledger with high-volume time-series market data.",
    highlights: [
      "Architected PostgreSQL for the financial ledger and MongoDB for time-series market data in one hybrid system",
      "Built a Flask REST API merging PostgreSQL holdings with live MongoDB prices into a single real-time P&L response",
      "Enforced trade integrity with row-level locking and a 5% price-tolerance check against live market data",
    ],
    metric: { value: "5%", label: "price-tolerance guard against front-running" },
  },
  {
    slug: "hik-leather",
    name: "HIK Leather",
    period: "2025",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Cloudinary"],
    summary:
      "A full-stack MERN e-commerce platform spanning catalog, checkout, orders, and an admin dashboard.",
    highlights: [
      "Shipped 8 features — catalog, cart, checkout, orders, reviews, wishlist, and an admin dashboard — on a clean controller/route/model architecture",
      "Built RESTful Node.js/Express APIs for product, order, and user operations with request-validation middleware across all routes",
      "Built a responsive React + Vite frontend with client-side routing and an admin dashboard for managing products and orders",
      "Integrated Cloudinary for cloud-based product image hosting in place of local storage",
    ],
  },

  // Next project goes here — copy the shape above, e.g.:
  // {
  //   slug: "your-next-project",
  //   name: "Project Name",
  //   period: "2026",
  //   stack: ["Tech", "Stack"],
  //   summary: "One sentence describing what it does and for whom.",
  //   highlights: ["Result-oriented bullet", "Another bullet"],
  //   links: { repo: "https://github.com/..." },
  //   metric: { value: "2x", label: "whatever improved" },
  // },
];
