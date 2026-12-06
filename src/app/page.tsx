"use client";
import { useEffect, useState } from "react";
import { Timeline } from "@/components/Timeline";
import type { StepRow } from "@/lib/types";

export default function Home() {
  const [steps, setSteps] = useState<StepRow[]>([]);

   useEffect(() => {
    fetch("/api/steps")
      .then((res) => res.json())
      .then((data) => setSteps(data));
  }, []);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">MepoPilot</h1>
      <p className="mt-2 text-gray-600">一个 Coding Agent 工作台</p>
      <p className="mt-2 text-sm text-gray-400">共 {steps.length} 条</p>
      <Timeline items={steps} />
    </main>
  );
}