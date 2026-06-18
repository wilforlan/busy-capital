export type NavLink = {
  label: string;
  href: string;
};

export type FocusSector = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SiteContent = {
  fundName: string;
  tagline: string;
  fundSize: string;
  regions: string[];
  sectors: FocusSector[];
  stats: Stat[];
};

export const siteContent: SiteContent = {
  fundName: "Busy Capital",
  tagline: "Backing dropouts building amazing companies",
  fundSize: "$20MM",
  regions: ["Middle-East Africa", "West Africa"],
  sectors: [
    {
      id: "healthcare",
      title: "Healthcare",
      description:
        "Digital health, diagnostics, and care delivery systems that expand access across underserved communities.",
      icon: "health",
    },
    {
      id: "greentech",
      title: "Greentech",
      description:
        "Climate solutions, renewable energy, and sustainable infrastructure built for African markets.",
      icon: "leaf",
    },
    {
      id: "mobility-logistics",
      title: "Mobility & Logistics",
      description:
        "Transportation networks, supply chain tools, and last-mile delivery platforms.",
      icon: "truck",
    },
    {
      id: "housing",
      title: "Housing",
      description:
        "Affordable housing, construction tech, and property platforms reshaping how people live.",
      icon: "home",
    },
  ],
  stats: [
    { value: "$20MM", label: "Fund I Size" },
    { value: "Pre-seed", label: "Stage Focus" },
    { value: "2", label: "Regions" },
    { value: "4", label: "Core Sectors" },
  ],
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Thesis", href: "#thesis" },
  { label: "Focus", href: "#focus" },
  { label: "For Founders", href: "#founders" },
  { label: "Updates", href: "#updates" },
];
