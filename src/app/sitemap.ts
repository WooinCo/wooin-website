import { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

type ChangeFreq = MetadataRoute.Sitemap[0]["changeFrequency"];

const routes: { path: string; priority: number; freq: ChangeFreq }[] = [
  { path: "/",            priority: 1.0, freq: "monthly" },
  { path: "/contact",     priority: 0.9, freq: "yearly"  },
  { path: "/quote",       priority: 0.9, freq: "yearly"  },
  { path: "/portfolio",   priority: 0.9, freq: "weekly"  },
  { path: "/newbuild",    priority: 0.8, freq: "monthly" },
  { path: "/remodel",     priority: 0.8, freq: "monthly" },
  { path: "/solar",       priority: 0.8, freq: "monthly" },
  { path: "/business",    priority: 0.8, freq: "monthly" },
  { path: "/products",    priority: 0.7, freq: "monthly" },
  { path: "/about",       priority: 0.7, freq: "monthly" },
  { path: "/history",     priority: 0.5, freq: "yearly"  },
  { path: "/organization",priority: 0.5, freq: "yearly"  },
  { path: "/partners",    priority: 0.5, freq: "yearly"  },
  { path: "/privacy",     priority: 0.3, freq: "yearly"  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map(({ path, priority, freq }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));
}
