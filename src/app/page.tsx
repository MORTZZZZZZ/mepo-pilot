"use client";
import { useEffect, useState } from "react";
import { Timeline } from "@/components/Timeline";
import type { StepRow } from "@/lib/types";



export default function Home() {
  const [steps, setSteps] = useState<StepRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadSteps() {
  const res =await fetch("/api/steps", { cache: "no-store" });
  setSteps(await res.json());
}

async function addStep() {
  await fetch("/api/steps", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "plan", payload: "手动添加的一步" }),
  })

  await loadSteps();
}

async function deleteStep(id: number) {
  await fetch(`/api/steps?id=${id}`, { method: "DELETE" });
  await loadSteps();
}

async function editStep(step: StepRow) {
  const next = window.prompt("改成什么？", step.payload);
  if (next === null || next.trim() === "") return;

  await fetch("/api/steps", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({id: step.id, payload: next}),
  })
  await loadSteps();
}

   useEffect(() => {
    loadSteps();
   },[]);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">MepoPilot</h1>
      <p className="mt-2 text-gray-600">一个 Coding Agent 工作台</p>
      <p className="mt-2 text-sm text-gray-400">共 {steps.length} 条</p>
      <button className="mt-4 rounded bg-black px-4 py-2 text-white"
        onClick={addStep}>增加一步</button>
      <Timeline items={steps} onDelete={deleteStep} onEdit={editStep} />
    </main>
  );
}

