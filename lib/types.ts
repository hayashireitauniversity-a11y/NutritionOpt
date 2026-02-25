export interface Product {
  id: string
  name: string
  price: number
  calories: number
  protein: number
  fat: number
  carbs: number
  vitaminC: number | null
  taste: number
}

export interface OptimizationConditions {
  budget: number
  minProtein: number
  maxCalories: number
  prioritizeTaste: boolean
}

export type OptimizationResult = {
  products?: Product[]
  selectedProducts?: Product[]
  totalPrice: number
  totalCalories: number
  totalProtein: number
  totalFat?: number
  totalCarbs?: number
}
