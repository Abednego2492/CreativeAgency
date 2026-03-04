export type ContentConfig = {
  hero: {
    video: string;
    video_link: string;
    cta: string;
    cta_text: string;
    headline_main: string;
    sub_headline_1: string;
    sub_headline_2: string;
    views_label: string;
    headline?: string;
  };
  showcase: Array<{ video: string; link: string; thumb: string }>;
  ecosystem: Array<{ name: string; logo: string; link: string }>;
  brains: Array<{ name: string; pos: string; img: string }>;
  brand: { company: string; address: string; email: string };
  header: { logo_url: string };
  contact: { whatsapp_number: string; whatsapp_message: string };
  auth: { customer_login_thumb_url: string; customer_login_canvas_guide: string };
};

export type TestimonyItem = {
  order_id?: string;
  customer_name?: string;
  rating?: number;
  comment?: string;
  product_name?: string;
  product_thumb?: string;
  created_at?: string;
  submission_note?: string;
};

declare global {
  interface Window {
    APP_CONFIG?: {
      SUPABASE_URL?: string;
      SUPABASE_ANON_KEY?: string;
    };
  }
}

function isPlaceholder(value?: string): boolean {
  if (!value) return true;
  const v = value.trim().toLowerCase();
  return (
    v.includes("your-project-id") ||
    v.includes("your-anon-public-key") ||
    v === "changeme"
  );
}

function getSupabaseCreds(): { url?: string; key?: string } {
  const appCfgUrl = window.APP_CONFIG?.SUPABASE_URL;
  const appCfgKey = window.APP_CONFIG?.SUPABASE_ANON_KEY;

  // Prefer runtime config from window, but ignore placeholders.
  const urlFromWindow = !isPlaceholder(appCfgUrl) ? appCfgUrl : undefined;
  const keyFromWindow = !isPlaceholder(appCfgKey) ? appCfgKey : undefined;

  // Fallback to Vite env for production builds.
  const envUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  const urlFromEnv = !isPlaceholder(envUrl) ? envUrl : undefined;
  const keyFromEnv = !isPlaceholder(envKey) ? envKey : undefined;

  return {
    url: urlFromWindow || urlFromEnv,
    key: keyFromWindow || keyFromEnv,
  };
}

function mergeContentConfig(parsed: Partial<ContentConfig>): ContentConfig {
  return {
    ...defaultContentConfig,
    ...parsed,
    hero: {
      ...defaultContentConfig.hero,
      ...(parsed.hero || {}),
    },
    brand: {
      ...defaultContentConfig.brand,
      ...(parsed.brand || {}),
    },
    header: {
      ...defaultContentConfig.header,
      ...(parsed.header || {}),
    },
    contact: {
      ...defaultContentConfig.contact,
      ...(parsed.contact || {}),
    },
    auth: {
      ...defaultContentConfig.auth,
      ...(parsed.auth || {}),
    },
    showcase: Array.isArray(parsed.showcase) && parsed.showcase.length > 0
      ? parsed.showcase
      : defaultContentConfig.showcase,
    ecosystem: Array.isArray(parsed.ecosystem) && parsed.ecosystem.length > 0
      ? parsed.ecosystem
      : defaultContentConfig.ecosystem,
    brains: Array.isArray(parsed.brains) && parsed.brains.length > 0
      ? parsed.brains
      : defaultContentConfig.brains,
  };
}

export const defaultContentConfig: ContentConfig = {
  hero: {
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    video_link: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    cta: "/order-form/customer-dashboard.html",
    cta_text: "START PROJECT",
    headline_main: "WE SHAPE CULTURE",
    sub_headline_1: "NOT JUST CONTENT",
    sub_headline_2: "WE BUILD IMPACT",
    views_label: "VIEWS VIDEO",
    headline: "WE SHAPE CULTURE NOT JUST CONTENT",
  },
  showcase: [
    {
      video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      link: "#",
      thumb: "",
    },
    {
      video: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      link: "#",
      thumb: "",
    },
    {
      video: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      link: "#",
      thumb: "",
    },
  ],
  ecosystem: [
    { name: "Agency Studio", logo: "", link: "#" },
    { name: "Dark Mode Inc.", logo: "", link: "#" },
    { name: "Glass Motion", logo: "", link: "#" },
  ],
  brains: [
    {
      name: "Sarah Jenkins",
      pos: "Creative Director",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Marcus Cole",
      pos: "Lead Strategy",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Elara Vane",
      pos: "Head of Design",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    },
  ],
  brand: {
    company: "Yougency Studio",
    address: "Jakarta, Indonesia",
    email: "hello@yougency.studio",
  },
  header: {
    logo_url: "",
  },
  contact: {
    whatsapp_number: "6281234567890",
    whatsapp_message: "Hello Yougency Studio, I'm interested in starting a project!",
  },
  auth: {
    customer_login_thumb_url: "",
    customer_login_canvas_guide: "1080x1920 (9:16 portrait)",
  },
};

export async function fetchContentConfig(): Promise<ContentConfig> {
  const { url: supabaseUrl, key: anonKey } = getSupabaseCreds();
  if (!supabaseUrl || !anonKey) return defaultContentConfig;

  const url = `${supabaseUrl}/rest/v1/landing_page_config?section=eq.content_management&key_name=eq.default&select=value_text&is_active=eq.true`;
  const res = await fetch(url, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
  });
  if (!res.ok) return defaultContentConfig;
  const rows = (await res.json()) as Array<{ value_text?: string }>;
  if (!rows?.length || !rows[0]?.value_text) return defaultContentConfig;
  try {
    const parsed = JSON.parse(rows[0].value_text) as Partial<ContentConfig>;
    return mergeContentConfig(parsed);
  } catch {
    return defaultContentConfig;
  }
}

export async function fetchTestimonyConfig(): Promise<TestimonyItem[]> {
  const { url: supabaseUrl, key: anonKey } = getSupabaseCreds();
  if (!supabaseUrl || !anonKey) return [];

  const url = `${supabaseUrl}/rest/v1/landing_page_config?section=eq.testimonials_section&key_name=eq.default&select=value_text&is_active=eq.true`;
  const res = await fetch(url, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
  });
  if (!res.ok) return [];
  const rows = (await res.json()) as Array<{ value_text?: string }>;
  if (!rows?.length || !rows[0]?.value_text) return [];
  try {
    const parsed = JSON.parse(rows[0].value_text);
    const items = Array.isArray(parsed?.items) ? parsed.items : [];
    return items.slice(0, 10);
  } catch {
    return [];
  }
}
