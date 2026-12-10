/**
 * Server-side data access for the public pages.
 *
 * Pages call these directly during server rendering instead of fetching
 * their own /api routes from the browser. Every function is fail-soft: if
 * the database (or WordPress) is unreachable it logs and returns an empty
 * result, and the UI falls back to its built-in demo content, the same as
 * the old client-side fetch error handling.
 *
 * `cache` dedupes calls within one render (e.g. settings is read by the
 * navbar, footer and page content).
 */
import { cache } from "react";
import connectDB from "@/lib/mongodb";
import { DEFAULT_SETTINGS } from "@/lib/site-defaults";
import Course from "@/models/Course";
import Film from "@/models/Film";
import NavigationItem from "@/models/NavigationItem";
import Project from "@/models/Project";
import Research from "@/models/Research";
import SiteSettings from "@/models/SiteSettings";
import Talk from "@/models/Talk";
import Testimonial from "@/models/Testimonial";
import Trait from "@/models/Trait";
import type {
  ICourse,
  IFilm,
  INavigationItem,
  IProject,
  IResearch,
  ISiteSettings,
  ITalk,
  ITestimonial,
  ITrait,
  Serialized,
} from "@/types";

/**
 * Convert Mongoose output into plain JSON (ObjectIds and Dates become
 * strings) so it can be passed as props to client components.
 */
function toPlain<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function query<T>(label: string, fallback: T, run: () => Promise<unknown>): Promise<T> {
  try {
    await connectDB();
    return toPlain<T>(await run());
  } catch (error) {
    console.error(`[data] Failed to load ${label}:`, error instanceof Error ? error.message : error);
    return fallback;
  }
}

/**
 * Site settings, or the defaults GET /api/settings returns when none are
 * saved yet. Null only when the database is unreachable.
 */
export const getSettings = cache(() =>
  query<Serialized<ISiteSettings> | null>("settings", null, async () =>
    (await SiteSettings.findOne().lean()) ?? DEFAULT_SETTINGS
  )
);

export const getNavigation = cache(async (): Promise<Serialized<INavigationItem>[]> => {
  const items = await query<Serialized<INavigationItem>[]>("navigation", [], () =>
    NavigationItem.find().sort({ order: 1 }).lean()
  );
  return items.filter((item) => item.active !== false);
});

export const getTraits = cache(() =>
  query<Serialized<ITrait>[]>("traits", [], () => Trait.find().sort({ order: 1 }).lean())
);

export const getFilms = cache(() =>
  query<Serialized<IFilm>[]>("films", [], () => Film.find().sort({ order: 1, createdAt: -1 }).lean())
);

export const getProjects = cache(() =>
  query<Serialized<IProject>[]>("projects", [], () => Project.find().sort({ order: 1, createdAt: -1 }).lean())
);

export const getCourses = cache(() =>
  query<Serialized<ICourse>[]>("courses", [], () => Course.find().sort({ order: 1, createdAt: -1 }).lean())
);

export const getResearch = cache(() =>
  query<Serialized<IResearch>[]>("research", [], () => Research.find().sort({ year: -1, createdAt: -1 }).lean())
);

export const getTestimonials = cache(() =>
  query<Serialized<ITestimonial>[]>("testimonials", [], () => Testimonial.find().sort({ createdAt: -1 }).lean())
);

export const getTalks = cache(() =>
  query<Serialized<ITalk>[]>("talks", [], () => Talk.find().sort({ date: -1 }).lean())
);

export interface BlogPostSummary {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  url: string;
}

interface WordPressPost {
  id: number;
  title?: { rendered?: string } | string;
  excerpt?: { rendered?: string };
  date: string;
  link?: string;
}

/** Latest posts from the WordPress blog, cached for an hour. */
export async function getBlogPosts(perPage = 3): Promise<BlogPostSummary[]> {
  const wpUrl = process.env.WORDPRESS_URL;
  if (!wpUrl) return [];

  try {
    const res = await fetch(`${wpUrl}/wp-json/wp/v2/posts?page=1&per_page=${perPage}&_embed`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const posts: WordPressPost[] = await res.json();

    return posts.map((post) => ({
      id: post.id,
      title: (typeof post.title === "string" ? post.title : post.title?.rendered) || "No Title",
      excerpt: post.excerpt?.rendered
        ? post.excerpt.rendered.replace(/<[^>]*>/g, "").slice(0, 120) + "..."
        : "Read the full post on our blog.",
      date: new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      url: post.link || "https://ssameers.wordpress.com/?share=twitter&nb=1",
    }));
  } catch (error) {
    console.error("[data] Failed to load blog posts:", error instanceof Error ? error.message : error);
    return [];
  }
}
