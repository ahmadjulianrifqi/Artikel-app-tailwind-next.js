"use client";

import { useEffect, useState } from "react";

interface Article {
  id: number;
  title: string;
  content: string;
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    // simulasi fetch artikel
    setArticles([
      { id: 1, title: "First Article", content: "This is the first article" },
      { id: 2, title: "Second Article", content: "This is the second article" },
    ]);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Articles Dashboard</h1>
      {articles.length === 0 ? (
        <p>No articles available.</p>
      ) : (
        <ul className="space-y-3">
          {articles.map((article) => (
            <li
              key={article.id}
              className="p-4 border rounded bg-gray-50 dark:bg-gray-800"
            >
              <h2 className="text-xl font-semibold">{article.title}</h2>
              <p className="text-gray-700 dark:text-gray-300">{article.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
