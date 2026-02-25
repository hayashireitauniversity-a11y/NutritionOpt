import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file" }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    const mindeeForm = new FormData()
    mindeeForm.append("document", new Blob([buffer]), file.name)

    const response = await fetch(
      "https://api.mindee.net/v1/products/mindee/nutrition_facts_label/v1/predict",
      {
        method: "POST",
        headers: {
          Authorization: `Token ${process.env.MINDEE_API_KEY}`,
        },
        body: mindeeForm,
      }
    )

    const result = await response.json()

    if (!response.ok) {
      return NextResponse.json(result, { status: 500 })
    }

    const prediction = result.document?.inference?.prediction

    return NextResponse.json({
      calories: prediction?.calories?.value ?? null,
      protein: prediction?.protein?.value ?? null,
      fat: prediction?.total_fat?.value ?? null,
      carbs: prediction?.total_carbohydrate?.value ?? null,
      vitaminC: prediction?.vitamin_c?.value ?? null,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "OCR failed" }, { status: 500 })
  }
}