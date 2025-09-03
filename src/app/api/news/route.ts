import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const page = req.nextUrl.searchParams.get("page"); // page bisa null
    const query = req.nextUrl.searchParams.get("query"); // kata kunci search

    const apiKey = process.env.NEWSDATA_API_KEY;
    if (!apiKey) throw new Error("API key not found");

    // Bangun URL API NewsData
    let url = `https://newsdata.io/api/1/news?apikey=${apiKey}&language=id,en`;
    if (page && page !== "1") url += `&page=${page}`;
    if (query) url += `&q=${encodeURIComponent(query)}`; // tambahkan search

    const res = await fetch(url);

    if (!res.ok) throw new Error(`NewsData API error: ${res.status}`);

    const data = await res.json();

    // ambil hasil dan nextPage dari response API
    const results = data.results || [];
    const nextPage = data.nextPage ? data.nextPage : null;

    return NextResponse.json({ results, nextPage });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal fetch data" }, { status: 500 });
  }
}
