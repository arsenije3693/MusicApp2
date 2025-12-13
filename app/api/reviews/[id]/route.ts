// app/api/reviews/[id]/route.ts
// force rebuild - cache bust

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../../lib/auth";
import { deleteReview } from "../../../../lib/repositories/reviewRepository";

export async function DELETE(_: any, { params }: any) {
  const session = await getServerSession(authOptions);

  if (session?.user?.role !== "admin") {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const id = Number(params.id);

  if (!id) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  try {
    await deleteReview(id);
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    console.error("Delete review error:", err);
    return NextResponse.json(
      { message: "Failed to delete review" },
      { status: 500 }
    );
  }
}
