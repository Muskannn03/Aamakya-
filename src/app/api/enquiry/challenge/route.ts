import { NextResponse } from "next/server";
import { createSpamChallenge } from "@/lib/spam-guard";

export async function GET() {
  const challenge = createSpamChallenge();
  return NextResponse.json(challenge, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, private",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
