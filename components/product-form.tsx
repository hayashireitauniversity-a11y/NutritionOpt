"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Product } from "@/lib/types"

interface ProductFormProps {
  products: Product[]
  onAdd: (product: Product) => void
  onRemove: (id: string) => void
}

const TASTE_LABELS = ["", "1", "2", "3", "4", "5"]

export function ProductForm({ products, onAdd, onRemove }: ProductFormProps) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [calories, setCalories] = useState("")
  const [protein, setProtein] = useState("")
  const [fat, setFat] = useState("")
  const [carbs, setCarbs] = useState("")
  const [vitaminC, setVitaminC] = useState("")
  const [taste, setTaste] = useState(3)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !price || !calories || !protein || !fat || !carbs) return

    onAdd({
      id: crypto.randomUUID(),
      name,
      price: Number(price),
      calories: Number(calories),
      protein: Number(protein),
      fat: Number(fat),
      carbs: Number(carbs),
      vitaminC: vitaminC ? Number(vitaminC) : null,
      taste,
    })

    setName("")
    setPrice("")
    setCalories("")
    setProtein("")
    setFat("")
    setCarbs("")
    setVitaminC("")
    setTaste(3)
  }

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Plus className="size-5 text-primary" />
          {"商品を追加"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Product Name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="product-name">{"商品名"}</Label>
            <Input
              id="product-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例：プロテインバー"
              required
            />
          </div>

          {/* Grid of numeric inputs */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="price">{"価格（円）"}</Label>
              <Input
                id="price"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="200"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="calories">{"カロリー（kcal）"}</Label>
              <Input
                id="calories"
                type="number"
                min={0}
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="250"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="protein">{"たんぱく質（g）"}</Label>
              <Input
                id="protein"
                type="number"
                min={0}
                step="0.1"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                placeholder="20"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fat">{"脂質（g）"}</Label>
              <Input
                id="fat"
                type="number"
                min={0}
                step="0.1"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                placeholder="8"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="carbs">{"炭水化物（g）"}</Label>
              <Input
                id="carbs"
                type="number"
                min={0}
                step="0.1"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                placeholder="30"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="vitaminC">{"ビタミンC（mg・任意）"}</Label>
              <Input
                id="vitaminC"
                type="number"
                min={0}
                step="0.1"
                value={vitaminC}
                onChange={(e) => setVitaminC(e.target.value)}
                placeholder="10"
              />
            </div>
          </div>

          {/* Taste slider */}
          <div className="flex flex-col gap-2">
            <Label>
              {"美味しさスコア："}{TASTE_LABELS[taste]}
            </Label>
            <Slider
              min={1}
              max={5}
              step={1}
              value={[taste]}
              onValueChange={([v]) => setTaste(v)}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{"1（まあまあ）"}</span>
              <span>{"5（絶品）"}</span>
            </div>
          </div>

          <Button type="submit" className="w-full md:w-auto md:self-end">
            {"商品を登録"}
          </Button>
        </form>

        {/* Product list table */}
        {products.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
              {"登録済み商品一覧"}
            </h3>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{"商品名"}</TableHead>
                    <TableHead className="text-right">{"価格"}</TableHead>
                    <TableHead className="text-right">{"カロリー"}</TableHead>
                    <TableHead className="text-right">{"たんぱく質"}</TableHead>
                    <TableHead className="hidden text-right md:table-cell">{"脂質"}</TableHead>
                    <TableHead className="hidden text-right md:table-cell">{"炭水化物"}</TableHead>
                    <TableHead className="text-right">{"美味しさ"}</TableHead>
                    <TableHead className="w-10">
                      <span className="sr-only">{"削除"}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell className="text-right">
                        {"¥"}{p.price.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        {p.calories}
                      </TableCell>
                      <TableCell className="text-right">
                        {p.protein}g
                      </TableCell>
                      <TableCell className="hidden text-right md:table-cell">
                        {p.fat}g
                      </TableCell>
                      <TableCell className="hidden text-right md:table-cell">
                        {p.carbs}g
                      </TableCell>
                      <TableCell className="text-right">
                        {"★".repeat(p.taste)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => onRemove(p.id)}
                          aria-label={`${p.name}を削除`}
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
