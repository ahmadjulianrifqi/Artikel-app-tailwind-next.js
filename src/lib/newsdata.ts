export interface Article {
  title: string;
  description: string;
  link: string;
  pubDate: string;
  source_id: string;
  image_url?: string;
  category?: string[];
}

export async function fetchArticles(
  page: number = 1,
  query: string = "",
  country: string = "id"
): Promise<{ results: Article[]; totalResults: number }> {
  const apiKey = process.env.NEXT_PUBLIC_NEWSDATA_API_KEY;
  const url = new URL("https://newsdata.io/api/1/news");
  url.searchParams.append("apikey", apiKey!);
  url.searchParams.append("country", country);
  url.searchParams.append("page", page.toString());
  if (query) url.searchParams.append("q", query);

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Gagal fetch data");

  const data = await res.json();
  return {
    results: data.results,
    totalResults: data.totalResults || 0,
  };
}
