"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { SupportDictionary } from "./dictionary"

type PlanId = "monthly" | "semiannual" | "yearly"
const PLAN_IDS: PlanId[] = ["monthly", "semiannual", "yearly"]

export function PlanPicker({
  plans,
  urls,
  primary,
  methods,
}: {
  plans: SupportDictionary["plans"]
  urls: Record<PlanId, string>
  primary: boolean
  methods: React.ReactNode
}) {
  const [selected, setSelected] = useState<PlanId>("monthly")
  const plan = plans[selected]

  return (
    <Card className={`p-6 sm:p-8 ${primary ? "border-primary/50" : ""}`}>
      <div role="radiogroup" aria-label={plans.pickerLabel} className="inline-flex w-fit self-start rounded-full border border-white/10 bg-white/[0.03] p-1">
        {PLAN_IDS.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected === id}
            onClick={() => setSelected(id)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              selected === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {plans[id].label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div aria-live="polite">
          <div className="text-5xl font-extrabold tracking-tight text-foreground tabular-nums">{plan.price}</div>
          <div className="mt-2 text-sm text-muted-foreground">{plan.period}</div>
        </div>
        <Button asChild size="lg" variant={primary ? "default" : "outline"} className="font-bold sm:min-w-56">
          <Link href={urls[selected]} target="_blank" rel="noopener noreferrer">
            {plan.cta}
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>

      <div className="mt-6 border-t border-white/5 pt-5">{methods}</div>
    </Card>
  )
}
