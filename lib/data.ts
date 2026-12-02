import rawSiteData from "@/data/site.json";
import type { SiteData } from "@/lib/types/site";

/**
 * Global, static site content. Edit `data/site.json` to change prices,
 * about text or contact details.
 */
export const siteData: SiteData = rawSiteData;

export const { business, about, services } = siteData;
