// lib/services/reviewService.ts

import { addReview, getReviewsByAlbum, deleteReview } from "../repositories/reviewRepository";
import { requireUser } from "../authCheck";

export const ReviewService = {
  getByAlbum(albumId: number) {
    return getReviewsByAlbum(albumId);
  },

  create(session: any, data: any) {
    requireUser(session);  // logged-in users + admins
    return addReview(data);
  },

  delete(session: any, id: number) {
    requireUser(session);
    return deleteReview(id);
  }
};
