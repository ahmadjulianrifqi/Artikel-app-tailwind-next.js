"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/hooks/useAuth";

interface Article {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  image_url?: string;
}

interface NewsDataResponse {
  results: Article[];
  nextPage?: number;
}

export default function ArticlesPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [articles, setArticles] = useState<Article[]>([]);
  const [nextPage, setNextPage] = useState<number | null>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchArticles = async (page: number, keyword?: string) => {
    if (!user) return; // Pastikan user login sebelum fetch
    try {
      setLoading(true);
      setError("");

      const url = `/api/news?page=${page}${keyword ? `&query=${encodeURIComponent(keyword)}` : ""}`;
      const res = await fetch(url);

      if (!res.ok) throw new Error("Gagal fetch data");

      const data: NewsDataResponse = await res.json();

      if (!data.results) throw new Error("Response tidak valid");

      setArticles(prev => page === 1 ? data.results : [...prev, ...data.results]);
      setNextPage(data.nextPage ?? null);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Gagal fetch data");
    } finally {
      setLoading(false);
    }
  };

  // Proteksi route + fetch data awal
  useEffect(() => {
    if (!user) {
      router.push("/auth/login");
    } else {
      fetchArticles(1, query);
    }
  }, [user, query]);

  const handleLoadMore = () => {
    if (nextPage) fetchArticles(nextPage, query);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setArticles([]);
    setNextPage(1);
    setQuery(searchTerm);
  };

  if (!user) return null; // Render kosong sementara sebelum redirect

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Articles</h1>

      <form onSubmit={handleSearch} className="flex mb-4 gap-2">
        <input
          type="text"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <ul className="space-y-6">
        {articles.map((article, idx) => (
          <li key={idx} className="border p-4 rounded shadow flex flex-col md:flex-row gap-4">
            {article.image_url && (
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full md:w-48 h-32 object-cover rounded"
              />
            )}
            <div className="flex-1">
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                {article.title}
              </a>
              <p className="text-sm text-gray-500 mt-1">{new Date(article.pubDate).toLocaleString()}</p>
              <p className="mt-2">{article.description}</p>
            </div>
          </li>
        ))}
      </ul>

      {nextPage && (
        <button
          onClick={handleLoadMore}
          disabled={loading}
          className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}
