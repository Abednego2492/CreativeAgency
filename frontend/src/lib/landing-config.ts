export type ContentConfig = {
  hero: {
    video: string;
    cta: string;
    headline: string;
  };
  showcase: Array<{ video: string; link: string; thumb: string }>;
  ecosystem: Array<{ name: string; logo: string; link: string }>;
  brains: Array<{ name: string; pos: string; img: string }>;
  brand: { company: string; address: string; email: string };
};

export type TestimonyItem = {
  order_id?: string;
  customer_name?: string;
  rating?: number;
  comment?: string;
  product_name?: string;
  product_thumb?: string;
  created_at?: string;
};

declare global {
  interface Window {
    APP_CONFIG?: {
      SUPABASE_URL?: string;
      SUPABASE_ANON_KEY?: string;
    };
  }
}

export const defaultContentConfig: ContentConfig = {
  hero: {
    video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    cta: "/order-form/login.html",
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
};

export async function fetchContentConfig(): Promise<ContentConfig> {
  const supabaseUrl = window.APP_CONFIG?.SUPABASE_URL;
  const anonKey = window.APP_CONFIG?.SUPABASE_ANON_KEY;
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
    const parsed = JSON.parse(rows[0].value_text);
    return { ...defaultContentConfig, ...parsed };
  } catch {
    return defaultContentConfig;
  }
}

export async function fetchTestimonyConfig(): Promise<TestimonyItem[]> {
  const supabaseUrl = window.APP_CONFIG?.SUPABASE_URL;
  const anonKey = window.APP_CONFIG?.SUPABASE_ANON_KEY;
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
