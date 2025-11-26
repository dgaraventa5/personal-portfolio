import { writeFileSync } from "fs";
import { blogPosts } from "../src/data/posts";
import { projects } from "../src/data/projects";

const BASE_URL = "https://domgaraventa.com";

const pages = [
  { url: "/", changefreq: "daily", priority: 1.0 },
  { url: "/portfolio", changefreq: "weekly", priority: 0.8 },
  { url: "/blog", changefreq: "weekly", priority: 0.8 },
  { url: "/lore", changefreq: "monthly", priority: 0.7 },
];

const postUrls = blogPosts.map((post) => ({
  url: `/blog/${post.slug}`,
  changefreq: "monthly",
  priority: 0.6,
  lastmod: post.date,
}));

const projectUrls = projects.map((project) => {
  // Ensure date is in YYYY-MM-DD format or at least YYYY
  // If it's just a year, append -01-01
  const date = project.date.length === 4 ? `${project.date}-01-01` : project.date;
  
  return {
    url: `/portfolio/${project.id}`,
    changefreq: "monthly",
    priority: 0.6,
    lastmod: date,
  };
});

const allUrls = [...pages, ...postUrls, ...projectUrls];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allUrls
    .map((page) => {
      return `
  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}
  </url>`;
    })
    .join("")}
</urlset>`;

writeFileSync("public/sitemap.xml", sitemap);
console.log("Sitemap generated at public/sitemap.xml");

