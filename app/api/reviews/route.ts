// app/api/reviews/route.ts
// force rebuild - cache bust

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import {
  addReview,
  getReviewsByAlbum,
} from "../../../lib/repositories/reviewRepository";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const albumIdParam = searchParams.get("albumId");
  const albumId = parseInt(albumIdParam || "", 10);

  if (isNaN(albumId)) {
    return NextResponse.json([], { status: 200 });
  }

  try {
    const reviews = await getReviewsByAlbum(albumId);
    return NextResponse.json(reviews);
  } catch (err) {
    console.error("Get reviews error:", err);
    return NextResponse.json(
      { error: "Failed to load reviews" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { albumId, rating, comment } = body;
    const username = session.user?.email || session.user?.name;
    
    if (!username) {
      return NextResponse.json({ error: "Username required" }, { status: 400 });
    }

    const review = await addReview({ albumId, username, rating, comment });
    return NextResponse.json(review, { status: 201 });
  } catch (err) {
    console.error("Add review error:", err);
    return NextResponse.json(
      { error: "Failed to add review" },
      { status: 500 }
    );
  }
}
