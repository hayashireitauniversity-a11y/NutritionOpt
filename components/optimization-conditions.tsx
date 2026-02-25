"use client"

import { useState } from "react"
import { Settings, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import type { OptimizationConditions as Conditions } from "@/lib/types"

interface OptimizationConditionsProps {
  onOptimize: (conditions: Conditions) => void
  isDisabled: boolean
}

export function OptimizationConditionsCard({
  onOptimize,
  isDisabled,
}: OptimizationConditionsProps) {
  const [budget, setBudget] = useState("1000")
  const [minProtein, setMinProtein] = useState("30")
  const [maxCalories, setMaxCalories] = useState("800")
  const [prioritizeTaste, setPrioritizeTaste] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onOptimize({
      budget: Number(budget),
      minProtein: Number(minProtein),
      maxCalories: Number(maxCalories),
      prioritizeTaste,
    })
  }

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Settings className="size-5 text-primary" />
          {"最適化条件"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="budget">{"予算（円）"}</Label>
              <Input
                id="budget"
                type="number"
                min={0}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="1000"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="min-protein">{"最低たんぱく質量（g）"}</Label>
              <Input
                id="min-protein"
                type="number"
                min={0}
                step="0.1"
                value={minProtein}
                onChange={(e) => setMinProtein(e.target.value)}
                placeholder="30"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="max-calories">{"最大カロリー（kcal）"}</Label>
              <Input
                id="max-calories"
                type="number"
                min={0}
                value={maxCalories}
                onChange={(e) => setMaxCalories(e.target.value)}
                placeholder="800"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="prioritize-taste"
              checked={prioritizeTaste}
              onCheckedChange={(checked) =>
                setPrioritizeTaste(checked === true)
              }
            />
            <Label htmlFor="prioritize-taste" className="cursor-pointer">
              {"美味しさを優先する"}
            </Label>
          </div>

          <Button
            type="submit"
            disabled={isDisabled}
            className="w-full md:w-auto md:self-end"
          >
            <Zap className="size-4" />
            {"最適化を実行"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
