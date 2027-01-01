import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const contentDir = path.join(process.cwd(), "content");

export type Update = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  html: string;
};

export type PublicationLink = {
  label: string;
  href: string;
};

export type Publication = {
  slug: string;
  title: string;
  date: string;
  authors: string[];
  abstract?: string;
  venue?: string;
  status?: string;
  links: PublicationLink[];
  html: string;
};

function listFiles(dir: string): string[] {
  const full = path.join(contentDir, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => /\.mdx?$/.test(f))
    .sort();
}

function readFile(dir: string, file: string): string {
  return fs.readFileSync(path.join(contentDir, dir, file), "utf8");
}

function slugFromFile(file: string): string {
  return file.replace(/\.mdx?$/, "");
}

async function renderMarkdown(markdown: string): Promise<string> {
  const result = await remark().use(remarkHtml, { sanitize: false }).process(markdown);
  return result.toString();
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (typeof value === "string")
    return value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  return [];
}

function toLinks(value: unknown): PublicationLink[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    if (typeof item === "object" && item !== null) {
      const obj = item as Record<string, unknown>;
      return {
        label: String(obj.label ?? "Link"),
        href: String(obj.href ?? "#"),
      };
    }
    return { label: "Link", href: String(item) };
  });
}

export const getUpdates = cache(async (): Promise<Update[]> => {
  const files = listFiles("updates");
  const updates = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(readFile("updates", file));
      return {
        slug: slugFromFile(file),
        title: String(data.title ?? "Untitled"),
        date: String(data.date ?? ""),
        description: data.description ? String(data.description) : undefined,
        html: await renderMarkdown(content),
      };
    }),
  );
  return updates.sort((a, b) => (a.date < b.date ? 1 : -1));
});

export const getPublications = cache(async (): Promise<Publication[]> => {
  const files = listFiles("publications");
  const publications = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(readFile("publications", file));
      return {
        slug: slugFromFile(file),
        title: String(data.title ?? "Untitled"),
        date: String(data.date ?? ""),
        authors: toStringArray(data.authors),
        abstract: data.abstract ? String(data.abstract) : undefined,
        venue: data.venue ? String(data.venue) : undefined,
        status: data.status ? String(data.status) : undefined,
        links: toLinks(data.links),
        html: await renderMarkdown(content),
      };
    }),
  );
  return publications.sort((a, b) => (a.date < b.date ? 1 : -1));
});

export async function getUpdate(slug: string): Promise<Update | undefined> {
  const updates = await getUpdates();
  return updates.find((u) => u.slug === slug);
}

export async function getPublication(slug: string): Promise<Publication | undefined> {
  const publications = await getPublications();
  return publications.find((p) => p.slug === slug);
}

export async function getAllSlugs(dir: "updates" | "publications"): Promise<string[]> {
  return listFiles(dir).map(slugFromFile);
}
