/**
 * GitHub data fetched once at BUILD time (no client-side API calls).
 * If the API fails or rate-limits, every function returns a fallback and the
 * site still builds. Set GITHUB_TOKEN in CI for a higher rate limit.
 */
import { site } from '../data/content';

export interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
}

export interface GitHubStats {
  ok: boolean;
  publicRepos: number;
  followers: number;
  totalStars: number;
  languages: { name: string; count: number }[];
  recent: Repo[];
  repos: Record<string, Repo>;
  fetchedAt: string;
}

let cache: Promise<GitHubStats> | null = null;

async function gh<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-build',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`https://api.github.com${path}`, { headers, signal: ctrl.signal });
    if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(t);
  }
}

async function load(): Promise<GitHubStats> {
  const user = site.githubUser;
  try {
    const [profile, repos] = await Promise.all([
      gh<{ public_repos: number; followers: number }>(`/users/${user}`),
      gh<Repo[]>(`/users/${user}/repos?per_page=100&sort=pushed`),
    ]);
    const own = repos.filter((r) => !r.fork);
    const langCount = new Map<string, number>();
    for (const r of own) if (r.language) langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1);
    return {
      ok: true,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      totalStars: own.reduce((s, r) => s + r.stargazers_count, 0),
      languages: [...langCount].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
      recent: [...own].sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 5),
      repos: Object.fromEntries(own.map((r) => [r.name, r])),
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.warn(`[github] using fallback: ${(err as Error).message}`);
    return {
      ok: false,
      publicRepos: 0,
      followers: 0,
      totalStars: 0,
      languages: [],
      recent: [],
      repos: {},
      fetchedAt: new Date().toISOString(),
    };
  }
}

export function getGitHubStats(): Promise<GitHubStats> {
  cache ??= load();
  return cache;
}
