/* Every project's facts live here. Home, Projects and the sidebar count all read this file. */
export type Project = {
  /** Who the work was for. Use "Client project" only for real client work. */
  type: "Personal project" | "Academic project" | "Client project";
  /** Set when other people worked on it too. */
  group?: boolean;
  title: string;
  category: string;
  url: string;
  images: [src: string, alt: string][];
  period: string;
  role: string;
  status: string;
  /** Short text on Home. */
  short: string;
  /** Opening text on Projects. */
  desc: string;
  does: string[];
  built: string;
  myPart?: string;
  outcome: string;
  stack: string[];
  live?: string;
  github?: string;
  /** Shown in place of the GitHub button when there is no code page. */
  noCode?: string;
};

const img = (name: string) => `/assets/images/${name}.webp`;

export const PROJECTS: Project[] = [
  {
    type: "Personal project",
    title: "LOL RANK TRACKER",
    category: "Full-Stack App · Riot Games API",
    url: "lol-rank-tracker · sample data",
    images: [
      [img("lol1"), "LoL Rank Tracker: Solo/Duo rank card with sample data"],
      [img("lol2"), "LoL Rank Tracker: LP progress chart with sample data"],
      [img("lol3"), "LoL Rank Tracker: Flex queue rank card with sample data"],
    ],
    period: "Aug 2026 — Sep 2026",
    role: "Full-Stack Developer",
    status: "Not online yet",
    short:
      "Tracks a League of Legends player's ranked progress with Riot API data, stored in PostgreSQL and charted over time.",
    desc: "A web app that follows a League of Legends player's ranked progress. The game shows your rank today. This app also saves each change, so you can see how your points (LP) moved over time.",
    does: [
      "Shows a player's tier, LP, wins and losses",
      "Switches between the Solo/Duo and Flex queues",
      "Works out the Solo/Duo win rate",
      "Draws Solo/Duo LP over time as a line chart",
    ],
    built:
      "Next.js handles both the page and the server side. One API route asks Riot for the player, then for their ranks. It saves to PostgreSQL only when LP, wins or losses change, so the chart has no repeated points. A second route sends that history to a Recharts line chart. The Riot API key stays on the server.",
    outcome:
      "A first version that covers the whole path, from Riot's data to a saved history and a chart. It runs on my own computer and is not online yet, so the screenshots use sample data.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Recharts",
    ],
  },
  {
    type: "Academic project",
    title: "AID4ODETTE",
    category: "Disaster Relief · Donation Website Concept",
    url: "rehein16.github.io/Aid4Odette---Phillipines/",
    images: [
      [img("aid1"), "Aid4Odette: home"],
      [img("aid2"), "Aid4Odette: contact"],
    ],
    period: "Oct 2024 — Nov 2024",
    role: "UI Designer & Developer",
    status: "Online",
    short:
      "A responsive donation website concept for communities hit by Typhoon Rai, with one clear call to action.",
    desc: "A donation website concept for communities hit by Typhoon Rai (Odette), made for school. It shows how a relief group could explain its cause and guide visitors to a donation form.",
    does: [
      "Explains the cause and how the group would work",
      "Lists contact details for donors and partners",
      "Takes visitors from the main button to a sample form",
      "Says on every screen that it is a school project",
    ],
    built:
      "One HTML page, with my own CSS on top of Bootstrap. The Bootstrap grid stacks the columns on phones and folds the menu into a button. There is no server or database, so the form does not send anything.",
    outcome:
      "A finished page that anyone can open on GitHub Pages. It has never been a real charity and collects no donations. In December 2026 I added a clear notice and removed the sample card fields.",
    stack: ["HTML5", "CSS3", "Bootstrap"],
    live: "https://rehein16.github.io/Aid4Odette---Phillipines/",
    github: "https://github.com/rehein16/Aid4Odette---Phillipines",
  },
  {
    type: "Academic project",
    title: "VERSACE BRAND CONCEPT",
    category: "Luxury Brand · WordPress Website",
    url: "rheinlacson.wordpress.com",
    images: [
      [img("versace1"), "Versace concept: home"],
      [img("versace2"), "Versace concept: blog"],
      [img("versace3"), "Versace concept: about"],
    ],
    period: "Feb 2025",
    role: "UI/UX Designer & Dev",
    status: "Online",
    short:
      "A dark, four-page WordPress site that presents Versace fragrances by mood. A school concept, not linked to Versace.",
    desc: "A small WordPress site that presents Versace fragrances, made for school. It is a design concept and has no connection to the Versace company.",
    does: [
      "Introduces three fragrances by mood: Bold, Sensual and Unforgettable",
      "Describes four more perfumes on a blog page, each with a photo",
      "Includes About and Contact pages, with a message form",
    ],
    built:
      "Built on WordPress.com, so there is no code to show. The work was in planning four pages, laying out photos and text, and keeping one dark look across the whole site.",
    outcome:
      "A finished four-page site that is still online. It shows I can also set up a website that its owner can update without touching code.",
    stack: ["WordPress", "UI Design"],
    live: "https://rheinlacson.wordpress.com/",
    noCode: "WordPress Build",
  },
  {
    type: "Academic project",
    title: "WINGS 2 GO",
    category: "Food & Beverage · Restaurant Website",
    url: "rehein16.github.io/Wings-2-Go/",
    images: [
      [img("wings1"), "Wings 2 Go: home"],
      [img("wings2"), "Wings 2 Go: featured flavors"],
      [img("wings3"), "Wings 2 Go: menu"],
    ],
    period: "Jul 2025 — Sep 2025",
    role: "Front-End Developer",
    status: "Online",
    short:
      "A responsive restaurant website with a menu, nine wing flavors and a working cart, made for school.",
    desc: "A restaurant website made for school. The subject is Wings 2 Go, a chicken wing restaurant in Angeles City and San Fernando, Pampanga. This is not the restaurant's official site.",
    does: [
      "Shows the menu, nine wing flavors and two short videos",
      "Lets visitors add items to a cart, change amounts and see the total",
      "Remembers the cart when the visitor leaves and comes back",
      "Shows both branches, a phone number and a map",
    ],
    built:
      "Five HTML pages with plain CSS and JavaScript, and no framework. The cart is saved in the visitor's browser with localStorage, so it works without a server. The layout changes for tablets and phones.",
    outcome:
      "A finished site you can try on GitHub Pages, from the menu to the cart. Checkout ends with a thank-you message. No real order or payment is sent.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    live: "https://rehein16.github.io/Wings-2-Go/",
    github: "https://github.com/rehein16/Wings-2-Go",
  },
  {
    type: "Academic project",
    group: true,
    title: "VELOUR",
    category: "E-Commerce · Luxury Perfume",
    url: "velourperfumes.onlinewebshop.net",
    images: [
      [img("velour1"), "Velour: home"],
      [img("velour2"), "Velour: shop"],
      [img("velour3"), "Velour: about"],
    ],
    period: "Mar 2025 — Apr 2025",
    role: "Front-End Developer",
    status: "Online",
    short:
      "A perfume store in dark gold, with customer accounts, a cart, orders and an admin area.",
    desc: "An online perfume shop that my group made for school. Customers can create an account, shop and place orders. An admin runs the shop from a separate area.",
    does: [
      "Lists 16 perfumes from Armani, Jean Paul Gaultier and Creed",
      "Customers can fill a cart, order and cancel a pending order",
      "Customers can see past orders and update their account",
      "Admins can add, edit and delete products, and search orders",
    ],
    built:
      "PHP pages with a MySQL database for the users, products and orders. Prices come from the database, and passwords are stored hashed. The dark and gold look is our own CSS.",
    myPart:
      "I was the front-end developer. I also contributed to the cart and the customer account pages.",
    outcome:
      "A working shop, from sign-up to a placed order, that is still online. No real payment is taken. The demo opens on a login page, so choose Create account first. Please use a made-up password, because the free host has no secure connection.",
    stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    live: "http://velourperfumes.onlinewebshop.net/login.php",
    github: "https://github.com/Jz100505/Velour",
  },
];

/** "Academic project", or "Academic group project" when it was a team effort. */
export const typeLabel = (p: Project) =>
  p.group ? p.type.replace(" project", " group project") : p.type;
