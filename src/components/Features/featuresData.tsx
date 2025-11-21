import { Feature } from "@/types/feature";

const IconBox = ({ d }: { d: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current">
    <path d={d} />
  </svg>
);

const featuresData: Feature[] = [
  {
    id: 1,
    icon: (
      <IconBox d="M4 6a2 2 0 0 1 2-2h4v4H4V6zm0 6h6v4H6a2 2 0 0 1-2-2v-2zm10-8h4a2 2 0 0 1 2 2v2h-6V4zm0 8h6v2a2 2 0 0 1-2 2h-4v-4z" />
    ),
    title: "Full-stack delivery",
    paragraph:
      "Websites, web apps, dashboards and APIs—designed, built, reviewed, and shipped under one roof.",
  },
  {
    id: 2,
    icon: (
      <IconBox d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 15l9 5 9-5" />
    ),
    title: "Modern UI/UX",
    paragraph:
      "Clean, accessible interfaces that feel fast and trustworthy—tailored to your brand and users.",
  },
  {
    id: 3,
    icon: (
      <IconBox d="M4 4h16v4H4V4Zm0 6h10v4H4v-4Zm0 6h16v4H4v-4Z" />
    ),
    title: "Dashboards & integrations",
    paragraph:
      "From analytics to payments and auth—we wire up the tools your team already uses.",
  },
  {
    id: 4,
    title: "Performance & SEO",
    paragraph:
      "Core Web Vitals, image optimization, and best-practice SEO baked in from day one.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 stroke-current"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12h16M12 4v16" />
      </svg>
    ),
  },
  {
    id: 5,
    icon: (
      <IconBox d="M6 6h12v12H6zM3 12h3m12 0h3M12 3v3m0 12v3" />
    ),
    title: "Scalable architecture",
    paragraph:
      "A sane codebase with typed APIs and component systems so features keep shipping—not breaking.",
  },
  {
    id: 6,
    icon: (
      <IconBox d="M5 20h14M7 9l3 3 7-7" />
    ),
    title: "Ongoing support",
    paragraph:
      "Retainers and maintenance for peace of mind—fixes, upgrades, and small wins every month.",
  },
];

export default featuresData;
