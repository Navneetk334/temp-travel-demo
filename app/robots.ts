import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/master-admin/",
        "/dashboard/",
        "/api/",
        "/login",
        "/register",
        "/forgot-password",
        "/book/",
      ],
    },
    sitemap: "https://www.temptravel.co.in/sitemap.xml",
  };
}
