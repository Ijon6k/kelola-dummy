import { NextRequest, NextResponse } from "next/server";
import { authenticateMockUser } from "@/lib/mock-data";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = authenticateMockUser(body?.email || "", body?.password || "");
    return NextResponse.json(result);
  } catch {
    const result = authenticateMockUser("manager@kelola.com");
    return NextResponse.json(result);
  }
}
