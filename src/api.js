import { getRecommendationsLocal } from "./utils/localRecommender"; // ✅ सही path

export async function getRecommendations(query, products) {
  return getRecommendationsLocal(query, products);
}
