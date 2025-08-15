// /app/api/blog/route.js
// Simple GET handler that returns blog posts JSON.
// Note: this file uses the App Router handler format.

import { NextResponse } from "next/server";
import { blogs } from "@/data/blogs";

export async function GET() {
  // You can add pagination/query handling here if needed.
  return NextResponse.json({ posts: blogs });
}
