/** Shape of `data/site.json`, the single source of content for the site. */

export interface BusinessInfo {
  name: string;
  description: string;
  /** Email address shown on the page. */
  email: string;
  /** Link target for the email address (e.g. `mailto:...`). */
  emailHref: string;
  phone: string;
  location: string;
}

export interface AboutSection {
  heading: string;
  text: string;
}

export interface AboutContent {
  title: string;
  sections: AboutSection[];
}

export interface ServiceItem {
  service: string;
  price: number;
  /** Overrides the formatted price, e.g. "+50%" for surcharges. */
  priceLabel?: string;
}

export interface ServiceCategory {
  category: string;
  items: ServiceItem[];
}

export interface SiteData {
  business: BusinessInfo;
  about: AboutContent;
  services: ServiceCategory[];
}
