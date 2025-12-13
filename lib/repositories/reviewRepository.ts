import pool from "@/lib/db";

export async function addReview(review: {
  albumId: number;
  username: string;
  rating: number;
  comment: string;
}) {
  const query = `
    INSERT INTO reviews (album_id, username, rating, comment)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [
    review.albumId,
    review.username,
    review.rating,
    review.comment,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function getReviewsByAlbum(albumId: number) {
  const query = `
    SELECT *
    FROM reviews
    WHERE album_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [albumId]);
  return result.rows;
}

export async function deleteReview(id: number) {
  await pool.query("DELETE FROM reviews WHERE id = $1", [id]);
}
