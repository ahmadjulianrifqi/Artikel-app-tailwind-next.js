import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const search = url.searchParams.get("search") || "";
    const page = Number(url.searchParams.get("page") || "1");
    const limit = Number(url.searchParams.get("limit") || "9");
    const skip = (page - 1) * limit;

    // Ambil artikel dari database
    const articles = await prisma.article.findMany({
      where: {
        title: { contains: search }, // SQLite-safe
      },
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    // Hitung total untuk pagination
    const total = await prisma.article.count({
      where: { title: { contains: search } },
    });

    return NextResponse.json({ articles, total, page, limit });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal fetch articles" }, { status: 500 });
  }
}
