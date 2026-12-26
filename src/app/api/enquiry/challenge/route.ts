import { NextRequest, NextResponse } from "next/server";
import { createFormToken } from "@/lib/spam-guard";

export async function GET(req: NextRequest) {
  const userAgent = req.headers.get("user-agent") || "";
  const tokenData = createFormToken(userAgent);
  return NextResponse.json(tokenData, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, private",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
