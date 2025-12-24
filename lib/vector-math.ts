export interface Point2D {
  x: number;
  y: number;
}

/**
 * Calculates the Euclidean distance between two vectors.
 */
export function euclideanDistance(a: number[], b: number[]): number {
  if (a.length !== b.length) throw new Error("Vector dimension mismatch");
  return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
}

/**
 * Calculates the Cosine Similarity between two vectors.
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) throw new Error("Vector dimension mismatch");
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dotProduct / (magA * magB);
}

/**
 * Maps three high-dimensional vectors (Query, Original, Refined) to a 2D plane
 * preserving the relative distances between them perfectly.
 * 
 * Query is placed at (0, 0).
 * Refined is placed on the positive X-axis.
 */
export function projectTo2D(
  vecQuery: number[],
  vecOriginal: number[],
  vecRefined: number[]
): { query: Point2D; original: Point2D; refined: Point2D } {
  // 1. Calculate distances (using Euclidean for spacing)
  // Note: For visualization of "semantic distance", cosine distance (1 - similarity) is often used,
  // but for a physical 2D plot, geometric distance (Euclidean) is easier to map directly.
  // However, since we show Cosine Score, we might want to map Cosine Distance.
  // Let's use Euclidean for the physical placement which usually correlates.
  
  const dQO = euclideanDistance(vecQuery, vecOriginal);
  const dQR = euclideanDistance(vecQuery, vecRefined);
  const dOR = euclideanDistance(vecOriginal, vecRefined);

  // 2. Query at (0, 0)
  const pQuery = { x: 0, y: 0 };

  // 3. Refined at (dQR, 0)
  const pRefined = { x: dQR, y: 0 };

  // 4. Original at (x, y)
  // Law of Cosines-like derivation or circle intersection
  // x = (d_query_original^2 + d_query_refined^2 - d_original_refined^2) / (2 * d_query_refined)
  
  // Guard against divide by zero if query and refined are identical (unlikely but possible)
  const x = dQR === 0 ? dQO : (Math.pow(dQO, 2) + Math.pow(dQR, 2) - Math.pow(dOR, 2)) / (2 * dQR);
  
  // y = sqrt(d_query_original^2 - x^2)
  // Clamp term to 0 to avoid NaN from floating point errors
  const yTerm = Math.pow(dQO, 2) - Math.pow(x, 2);
  const y = yTerm < 0 ? 0 : Math.sqrt(yTerm);

  const pOriginal = { x, y };

  return { query: pQuery, original: pOriginal, refined: pRefined };
}
