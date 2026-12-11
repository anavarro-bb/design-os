import type { MetadataRoute } from "next";

/** A study clone of someone else's product should not be indexed as if it were
 *  that product. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
