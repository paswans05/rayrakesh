import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/", "/home-2", "/home-3"],
      },
    ],
    sitemap: "https://www.erakesh.com/sitemap.xml",
    host: "https://www.erakesh.com",
  };
}
