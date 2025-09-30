// कोई import ज़रूरी नहीं
export function getRecommendationsLocal(query, products) {
  const q = query.toLowerCase();
  let maxPrice = Infinity;

  // "under 700" जैसा text पकड़ो
  const priceMatch = q.match(/under\s*\$?(\d+)/);
  if (priceMatch) maxPrice = Number(priceMatch[1]);

  // category detect करो
  const categories = ["phone", "laptop", "headphones"];
  const detectedCategory = categories.find((c) => q.includes(c));

  // filter
  return products.filter((p) => {
    if (detectedCategory && !p.category.includes(detectedCategory)) return false;
    if (p.price > maxPrice) return false;
    return true;
  });
}
