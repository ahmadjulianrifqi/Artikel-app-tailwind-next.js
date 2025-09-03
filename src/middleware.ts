import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  const token = req.headers.get("authorization")?.split(" ")[1]; // ambil Bearer token

  // Skip middleware untuk endpoint publik
  if (
    req.nextUrl.pathname.startsWith("/api/auth") || // login/register
    req.nextUrl.pathname.startsWith("/api/news")   // publik news API
  ) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.json({ error: "Unauthorized, token required" }, { status: 401 });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET!); // validasi token
    return NextResponse.next();
  } catch (err) {
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 403 });
  }
}

export const config = {
  matcher: ["/api/:path*"], // proteksi semua route api/*
};
