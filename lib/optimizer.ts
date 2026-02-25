import { type Product, type OptimizationConditions, type OptimizationResult } from "./types"

/**
 * Simple brute-force optimization over product subsets.
 * For each non-empty subset of products, check if it meets the constraints,
 * then pick the best combo by a scoring function.
 */
export function optimize(
  products: Product[],
  conditions: OptimizationConditions
): OptimizationResult | null {
  if (products.length === 0) return null

  // Limit brute-force to reasonable subset sizes (up to 20 products)
  const n = Math.min(products.length, 20)
  const subset = products.slice(0, n)

  let bestResult: OptimizationResult | null = null
  let bestScore = -Infinity

  // Iterate all non-empty subsets via bitmask
  const total = 1 << n
  for (let mask = 1; mask < total; mask++) {
    const selected: Product[] = []

    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        selected.push(subset[i])
      }
    }

    const totalPrice = selected.reduce((s, p) => s + p.price, 0)
    const totalCalories = selected.reduce((s, p) => s + p.calories, 0)
    const totalProtein = selected.reduce((s, p) => s + p.protein, 0)
    const totalFat = selected.reduce((s, p) => s + p.fat, 0)
    const totalCarbs = selected.reduce((s, p) => s + p.carbs, 0)

    // Check constraints
    if (totalPrice > conditions.budget) continue
    if (totalCalories > conditions.maxCalories) continue
    if (totalProtein < conditions.minProtein) continue

    // Score: protein per yen + optional taste bonus
    const avgTaste =
      selected.reduce((s, p) => s + p.taste, 0) / selected.length

    let score = totalProtein / Math.max(totalPrice, 1)

    if (conditions.prioritizeTaste) {
      score += avgTaste * 2
    }

    if (score > bestScore) {
      bestScore = score

      bestResult = {
        // ⭐ 既存互換
        products: selected,

        // ⭐ UI用（推奨）
        selectedProducts: selected,

        totalPrice,
        totalCalories,
        totalProtein,
        totalFat,
        totalCarbs,
      }
    }
  }

  return bestResult
}