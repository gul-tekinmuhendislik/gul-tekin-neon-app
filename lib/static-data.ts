import fs from "fs";
import path from "path";
import { prefixInternalLinks, withBasePath } from "./base-path";

export type HomeMetrics = {
  projectCount: number;
  locationCount: number;
  updatedAt: string;
};

const staticDir = path.join(process.cwd(), "data", "static");

const defaultHomeMetrics: HomeMetrics = {
  projectCount: 236,
  locationCount: 13,
  updatedAt: new Date().toISOString(),
};

export function readStaticJson<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) {
      return fallback;
    }
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`Static data read failed for ${filePath}:`, error);
    return fallback;
  }
}

function readTable<T>(name: string, fallback: T[]): T[] {
  return readStaticJson<T[]>(path.join(staticDir, `${name}.json`), fallback);
}

function readOne<T>(name: string, slugField: string, slug: string): T | null {
  const rows = readTable<T>(name, []);
  return rows.find((row: any) => row[slugField] === slug) || null;
}

export function getHomeMetrics(): HomeMetrics {
  const staticHomeMetrics = readStaticJson<HomeMetrics>(
    path.join(staticDir, "home.json"),
    defaultHomeMetrics
  );
  return staticHomeMetrics;
}

// Compute metrics from static snapshot data (no DB calls)
export function getHomeMetricsFromSnapshot(): HomeMetrics {
  const projeler = getAllProjeler();
  const lokasyonlar = getAllLokasyonlar();
  return {
    projectCount: projeler.length,
    locationCount: lokasyonlar.length,
    updatedAt: new Date().toISOString(),
  };
}

export type Urun = {
  id: string;
  urun_adi: string;
  slug: string;
  aciklama?: string;
  fiyat?: number;
  kategori?: string;
  marka?: string;
  sku?: string;
  stokta?: boolean;
  etiketler?: string[];
  gorsel_url?: string;
  cloudinary_url?: string;
  cloudinary_public_id?: string;
  aktif?: boolean;
  siralama_no?: number;
  ozellikler?: string;
  agirlik?: number;
  boyutlar?: string;
  synced_at?: string;
  updated_at?: string;
  hizmet_id?: string;
  hizmet_adi?: string;
  anasayfa_goster?: boolean;
};

type UrunImageOverride = Pick<Urun, "cloudinary_url" | "cloudinary_public_id"> & {
  replace_existing?: boolean;
};

export function getAllUrunler(): Urun[] {
  // Keep approved image corrections separate so snapshot exports cannot erase them.
  // Existing images are preserved unless a product explicitly opts into replacement.
  const imageOverrides = readStaticJson<Record<string, UrunImageOverride>>(
    path.join(staticDir, "urun-image-overrides.json"),
    {}
  );

  return readTable<Urun>("urunler", []).map((urun) => {
    const imageOverride = Object.prototype.hasOwnProperty.call(imageOverrides, urun.slug)
      ? imageOverrides[urun.slug]
      : undefined;
    if (!imageOverride) {
      return urun;
    }
    const { replace_existing, ...imageFields } = imageOverride;
    if ((urun.cloudinary_url || urun.gorsel_url) && !replace_existing) {
      return urun;
    }
    return { ...urun, ...imageFields };
  });
}

export function getUrunBySlug(slug: string): Urun | null {
  return getAllUrunler().find((urun) => urun.slug === slug) || null;
}

export function getUrunlerByKategori(kategori: string): Urun[] {
  return getAllUrunler().filter((u) => u.kategori === kategori);
}

export function getUrunlerByMarka(marka: string): Urun[] {
  return getAllUrunler().filter((u) => u.marka?.toLowerCase() === marka.toLowerCase());
}

export function getUrunlerByHizmetId(hizmetId: string): Urun[] {
  return getAllUrunler().filter((u) => u.hizmet_id === hizmetId);
}

export function getUrunCategories(): { kategori: string; count: number }[] {
  const urunler = getAllUrunler();
  const map = new Map<string, number>();
  for (const u of urunler) {
    if (u.kategori) {
      map.set(u.kategori, (map.get(u.kategori) || 0) + 1);
    }
  }
  return Array.from(map.entries()).map(([kategori, count]) => ({ kategori, count }));
}

export function getUrunBrands(): { marka: string; count: number }[] {
  const urunler = getAllUrunler();
  const map = new Map<string, number>();
  for (const u of urunler) {
    if (u.marka) {
      map.set(u.marka, (map.get(u.marka) || 0) + 1);
    }
  }
  return Array.from(map.entries()).map(([marka, count]) => ({ marka, count }));
}

export type Hizmet = {
  id: string;
  hizmet_adi: string;
  slug: string;
  aciklama?: string;
  kategori?: string;
  resim_url?: string;
  cloudinary_url?: string;
  marka_text?: string[];
  ana_faaliyet_konusu?: string[];
  urunler?: string[];
  seo_title?: string;
  seo_description?: string;
  seo_index?: number;
  aktif?: boolean;
  updated_at?: string;
};

export function getAllHizmetler(): Hizmet[] {
  // Keep approved service illustrations independent of regenerated data snapshots.
  const imageOverrides = readStaticJson<
    Record<string, { cloudinary_url: string; cloudinary_public_id: string }>
  >(path.join(staticDir, "hizmet-image-overrides.json"), {});

  return readTable<Hizmet>("hizmetler", []).map((hizmet) => {
    const imageOverride = Object.prototype.hasOwnProperty.call(imageOverrides, hizmet.slug)
      ? imageOverrides[hizmet.slug]
      : undefined;
    return imageOverride ? { ...hizmet, ...imageOverride } : hizmet;
  });
}

export function getHizmetBySlug(slug: string): Hizmet | null {
  return getAllHizmetler().find((hizmet) => hizmet.slug === slug) || null;
}

export type Marka = {
  id: string;
  marka_adi: string;
  slug: string;
  aciklama?: string;
  website?: string;
  logo_url?: string;
  cloudinary_url?: string;
  kategori?: string;
  aktif?: boolean;
  yetkili_servis?: boolean;
  siralama_no?: number;
  updated_at?: string;
  email?: string;
  url?: string;
};

export function getAllMarkalar(): Marka[] {
  return readTable<Marka>("markalar", []);
}

export function getMarkaBySlug(slug: string): Marka | null {
  return readOne<Marka>("markalar", "slug", slug);
}

export type Proje = {
  id: number;
  airtable_id: string;
  proje_adi: string;
  slug: string;
  aciklama: string;
  mahalle: string;
  ilce: string;
  baslangic_tarihi: string;
  bitis_tarihi: string;
  proje_yili: string;
  ana_faaliyet_konusu: string[];
  airtable_resim_url: string;
  airtable_galeri_urls: string[];
  cloudinary_url: string;
  cloudinary_public_id: string;
  cloudinary_galeri_urls: string[];
  cloudinary_galeri_public_ids: string[];
  aktif: boolean;
  sira: number;
  updated_at: string;
};

export function getAllProjeler(): Proje[] {
  return readTable<Proje>("projeler", []);
}

export function getProjeBySlug(slug: string): Proje | null {
  return readOne<Proje>("projeler", "slug", slug);
}

export type BlogPost = {
  id: number;
  title: string;
  slug: string;
  content: string;
  summary?: string;
  image_url?: string;
  cloudinary_url?: string;
  category?: string;
  tags: string[];
  author?: string;
  status?: string;
  published_at?: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string[];
  read_time?: number;
  view_count?: number;
  created_at?: string;
  updated_at?: string;
};

type BlogPostContentOverride = Partial<Pick<
  BlogPost,
  "title" | "content" | "summary" | "seo_title" | "seo_description" | "seo_keywords" | "updated_at"
>>;

export type GeneratedContent = {
  id: number;
  topic: string;
  title: string;
  content: string;
  meta_title?: string;
  meta_description?: string;
  keywords: string[];
  status?: string;
  published_at?: string;
  created_at?: string;
  updated_at?: string;
  slug?: string;
  image_url?: string;
};

export function getAllBlogPosts(): BlogPost[] {
  // İçerikteki iç linkler (markdown/HTML) alt dizin yayınında yayın yolu önekini alır.
  const posts = readTable<BlogPost>("blog_posts", []).map((p) => ({
    ...p,
    content: prefixInternalLinks(p.content),
    image_url: withBasePath(p.image_url),
  }));
  const generated = readTable<GeneratedContent>("generated_content", [])
    .filter((g) => g.status === "completed" || g.status === "published")
    .map((g) => ({
      id: g.id,
      title: g.title,
      // Some generated slugs contain literal quotes, which are invalid in file paths
      slug: g.slug!.replace(/"/g, ""),
      content: prefixInternalLinks(g.content),
      summary: g.meta_description,
      image_url: withBasePath(g.image_url),
      category: g.topic,
      tags: g.keywords,
      status: g.status,
      published_at: g.published_at,
      seo_title: g.meta_title,
      seo_description: g.meta_description,
      seo_keywords: g.keywords,
      created_at: g.created_at,
      updated_at: g.updated_at,
    }));
  // Keep approved editorial corrections independent of regenerated snapshots.
  const contentOverrides = readStaticJson<Record<string, BlogPostContentOverride>>(
    path.join(staticDir, "blog-content-overrides.json"),
    {}
  );

  return [...posts, ...generated].map((post) => {
    const override = Object.prototype.hasOwnProperty.call(contentOverrides, post.slug)
      ? contentOverrides[post.slug]
      : undefined;
    if (!override) {
      return post;
    }
    return {
      ...post,
      title: override.title ?? post.title,
      content: prefixInternalLinks(override.content ?? post.content),
      summary: override.summary ?? post.summary,
      seo_title: override.seo_title ?? post.seo_title,
      seo_description: override.seo_description ?? post.seo_description,
      seo_keywords: override.seo_keywords ?? post.seo_keywords,
      updated_at: override.updated_at ?? post.updated_at,
    };
  }).sort(
    (a, b) =>
      new Date(b.published_at || b.updated_at || b.created_at || 0).getTime() -
      new Date(a.published_at || a.updated_at || a.created_at || 0).getTime()
  );
}

function normalizeBlogSlug(slug: string): string {
  try {
    return decodeURIComponent(slug).normalize("NFC");
  } catch {
    // Malformed percent escapes must not break the page lookup.
    return slug.normalize("NFC");
  }
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const posts = getAllBlogPosts();
  const normalizedSlug = normalizeBlogSlug(slug);
  return posts.find((p) => normalizeBlogSlug(p.slug) === normalizedSlug) || null;
}

export function getAllBlogPostSlugs(): string[] {
  return getAllBlogPosts().map((p) => p.slug).filter(Boolean);
}

export type Lokasyon = {
  id: number;
  ilce_adi: string;
  slug: string;
  il?: string;
  aciklama?: string;
  resim_url?: string;
  aktif?: boolean;
  sira?: number;
};

export type Mahalle = {
  id: number;
  ilce_id: number;
  mahalle_adi: string;
  slug: string;
  proje_sayisi?: number;
  aciklama?: string;
};

export function getAllLokasyonlar(): Lokasyon[] {
  // resim_url public/ altındaki yerel görsellerdir ("/dalaman.jpg"); yayın yolu öneki eklenir.
  return readTable<Lokasyon>("hizmet_lokasyonlari", []).map((l) => ({
    ...l,
    resim_url: withBasePath(l.resim_url),
  }));
}

export function getAllMahalleler(): Mahalle[] {
  return readTable<Mahalle>("mahalleler", []);
}

export type FAQ = {
  id: number;
  soru: string;
  cevap: string;
  kategori?: string;
  sayfa_tipi?: string;
  sayfa_slug?: string;
  siralama_no?: number;
  aktif?: boolean;
};

export function getAllFAQs(): FAQ[] {
  return readTable<FAQ>("faq", []);
}

export function getFAQsByKategori(kategori: string): FAQ[] {
  return getAllFAQs().filter((f) => f.kategori === kategori);
}

export function getFAQsBySayfa(sayfa_tipi: string, sayfa_slug: string): FAQ[] {
  return getAllFAQs().filter(
    (f) => f.sayfa_tipi === sayfa_tipi && f.sayfa_slug === sayfa_slug
  );
}

export type NavItem = {
  id: number;
  title: string;
  href: string;
  order_index: number;
  is_active?: boolean;
  parent_id?: number;
  icon?: string;
  target?: string;
};

export function getAllNavigationMenu(): NavItem[] {
  return readTable<NavItem>("navigation_menu", []);
}
