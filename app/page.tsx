"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { ProductForm } from "@/components/product-form"
import { OptimizationConditionsCard } from "@/components/optimization-conditions"
import { ResultCard } from "@/components/result-card"
import { optimize } from "@/lib/optimizer"
import { supabase } from "@/lib/supabaseClient"
import type {
  Product,
  OptimizationConditions,
  OptimizationResult,
} from "@/lib/types"

const INITIAL_PRODUCTS: Product[] = [
  { id: "1", name: "プロテインバー", price: 200, calories: 250, protein: 20, fat: 8, carbs: 25, vitaminC: null, taste: 4 },
  { id: "2", name: "サラダチキン", price: 220, calories: 110, protein: 24, fat: 1.5, carbs: 0.5, vitaminC: null, taste: 3 },
  { id: "3", name: "バナナ", price: 100, calories: 86, protein: 1.1, fat: 0.2, carbs: 22, vitaminC: 16, taste: 5 },
  { id: "4", name: "ギリシャヨーグルト", price: 180, calories: 100, protein: 10, fat: 0, carbs: 12, vitaminC: null, taste: 4 },
  { id: "5", name: "ゆで卵（2個）", price: 80, calories: 150, protein: 13, fat: 10, carbs: 1, vitaminC: null, taste: 3 },
]

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)
  const [result, setResult] = useState<OptimizationResult | null>(null)
  const [conditions, setConditions] = useState<OptimizationConditions | null>(null)
  const [hasRun, setHasRun] = useState(false)

  const [history, setHistory] = useState<any[]>([])
  const [showHistory, setShowHistory] = useState(false)

  function handleAddProduct(product: Product) {
    setProducts((prev) => [...prev, product])
  }

  function handleRemoveProduct(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  function handleOptimize(conds: OptimizationConditions) {
    setConditions(conds)
    const res = optimize(products, conds)
    setResult(res)
    setHasRun(true)
  }

  async function saveMealRecord() {
    if (!result) return

    const { error } = await supabase.from("meal_records").insert([
      {
        data: {
          date: new Date().toISOString(),
          products,
          result,
        },
      },
    ])

    if (error) {
      console.error(error)
      alert("保存失敗")
    } else {
      alert("保存成功 🎉")
    }
  }

  async function fetchHistory() {
    const { data, error } = await supabase
      .from("meal_records")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5)

    if (!error) {
      setHistory(data ?? [])
      setShowHistory(true)
    }
  }

  const funnyComment = useMemo(() => {
    if (!hasRun || !result) return null

    const totalCalories = (result as any).totalCalories ?? 0
    const totalPrice = (result as any).totalPrice ?? 0
    const totalProtein = (result as any).totalProtein ?? 0

    if (totalCalories > 1000) return "胃袋がプロ契約を結びました。"
    if (totalPrice > 0 && totalPrice < 300) return "節約界の新星、ここに爆誕。"
    if (totalProtein > 60) return "筋肉がログインしました。"
    if (totalCalories === 0) return "空気を食べるタイプですね。"

    return "堅実すぎて逆に面白い。"
  }, [hasRun, result])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-6">
        <div className="flex flex-col gap-6">
          <ProductForm products={products} onAdd={handleAddProduct} onRemove={handleRemoveProduct} />

          <OptimizationConditionsCard onOptimize={handleOptimize} isDisabled={products.length === 0} />

          <ResultCard result={result} conditions={conditions} hasRun={hasRun} />

          {hasRun && result && (
            <div className="flex gap-3">
              <button onClick={saveMealRecord} className="rounded-lg bg-primary px-4 py-2 text-white">
                💾 保存
              </button>

              <button onClick={fetchHistory} className="rounded-lg border px-4 py-2">
                📜 履歴表示
              </button>
            </div>
          )}

          {/* ⭐ 履歴UI（最適商品だけ表示） */}
          {showHistory && (
            <div className="rounded-xl border p-4">
              <h2 className="mb-4 font-semibold text-lg">📜 保存履歴</h2>

              <div className="space-y-4">
                {history.map((item) => {
                  const data = item.data
                  const res = data.result
                  const selectedProducts = res.items ?? res.selectedProducts ?? []

                  return (
                    <div key={item.id} className="rounded-xl border p-4 bg-card">
                      <div className="text-sm text-muted-foreground mb-2">
                        🕒 {new Date(item.created_at).toLocaleString()}
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                        <div>🔥 カロリー: {res.totalCalories ?? "-"}</div>
                        <div>💪 タンパク質: {res.totalProtein ?? "-"}</div>
                        <div>💰 価格: ¥{res.totalPrice ?? "-"}</div>
                        <div>🥑 脂質: {res.totalFat ?? "-"}</div>
                      </div>

                      <div>
                        <div className="font-medium mb-1">🍽 最適商品</div>

                        {selectedProducts.length === 0 ? (
                          <div className="text-sm text-muted-foreground">
                            商品データが見つかりません
                          </div>
                        ) : (
                          <ul className="text-sm space-y-1">
                            {selectedProducts.map((p: any) => (
                              <li key={p.id ?? p.name} className="flex justify-between border-b pb-1">
                                <span>{p.name}</span>
                                <span className="text-muted-foreground">
                                  {p.calories ?? "-"} kcal
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {funnyComment && (
            <div className="rounded-xl border bg-muted p-4 text-sm">
              🤖 コメント：
              <span className="ml-2 font-semibold">{funnyComment}</span>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}