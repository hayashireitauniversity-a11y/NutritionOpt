"use client"

import { Trophy, AlertTriangle, Utensils } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { OptimizationResult, OptimizationConditions } from "@/lib/types"

interface ResultCardProps {
  result: OptimizationResult | null
  conditions: OptimizationConditions | null
  hasRun: boolean
}

export function ResultCard({ result, conditions, hasRun }: ResultCardProps) {
  if (!hasRun) {
    return (
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Trophy className="size-5 text-primary" />
            {"最適な組み合わせ"}
          </CardTitle>
          <CardDescription>
            {"商品を登録して最適化を実行してください"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-3 py-8 text-muted-foreground">
            <Utensils className="size-10 text-muted-foreground/40" />
            <p className="text-sm">{"結果がここに表示されます"}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result || !conditions) {
    return (
      <Card className="border-destructive/30 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Trophy className="size-5 text-primary" />
            {"最適な組み合わせ"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 rounded-lg bg-destructive/10 p-4 text-destructive">
            <AlertTriangle className="size-5 shrink-0" />
            <p className="text-sm font-medium">
              {"条件に合う組み合わせが見つかりませんでした。条件を緩和してお試しください。"}
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const proteinPercent = Math.min(
    100,
    (result.totalProtein / conditions.minProtein) * 100
  )
  const caloriePercent = Math.min(
    100,
    (result.totalCalories / conditions.maxCalories) * 100
  )

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="size-5 text-primary" />
          {"最適な組み合わせ"}
        </CardTitle>
        <CardDescription>
          {result.products.length}{"品が選択されました"}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {/* Selected product cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {result.products.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border bg-secondary/50 p-4 transition-colors"
            >
              <p className="font-semibold text-foreground">{p.name}</p>
              <div className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
                <span>{"¥"}{p.price.toLocaleString()}</span>
                <span>{p.calories}kcal / {p.protein}g {"たんぱく質"}</span>
                <span>{"美味しさ："}{"★".repeat(p.taste)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <SummaryItem
            label="合計価格"
            value={`¥${result.totalPrice.toLocaleString()}`}
          />
          <SummaryItem
            label="合計カロリー"
            value={`${result.totalCalories}kcal`}
          />
          <SummaryItem
            label="合計たんぱく質"
            value={`${result.totalProtein}g`}
          />
          <SummaryItem
            label="合計脂質"
            value={`${result.totalFat}g`}
          />
        </div>

        {/* Progress bars */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {"たんぱく質達成率"}
              </span>
              <span className="font-semibold text-foreground">
                {Math.round(proteinPercent)}%
              </span>
            </div>
            <Progress value={proteinPercent} className="h-3" />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {"カロリー使用率"}
              </span>
              <span className="font-semibold text-foreground">
                {Math.round(caloriePercent)}%
              </span>
            </div>
            <Progress
              value={caloriePercent}
              className={`h-3 ${caloriePercent > 90 ? "[&>div]:bg-warning" : ""}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/60 p-3 text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-bold text-foreground">{value}</p>
    </div>
  )
}
