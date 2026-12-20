"use client";
import { useEffect, useState } from "react";
import { Timeline } from "@/components/Timeline";
import type { StepRow } from "@/lib/types";



export default function Home() {
  const [steps, setSteps] = useState<StepRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadSteps() {
  setLoading(true);
  try {
    const res = await fetch("/api/steps", { cache: "no-store" });
    if (!res.ok) throw new Error("接口返回" + res.status);
    const data = await res.json();
    setSteps(data);
    setError("");
  } catch (e) {
    setError(e instanceof Error ? e.message : "未知错误");
  } finally {
    setLoading(false);
  }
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
      
      <div className="mt-4 flex gap-2">
        <button className="rounded bg-black px-4 py-2 text-white" onClick={addStep}>
          增加一步
        </button>
      </div>

      {!loading && !error && steps.length > 0 && (
        <p className="mt-4 text-sm text-gray-400">共 {steps.length} 条</p>
      )}

      {error ? (
        <div className="mt-4 rounded bg-red-50 p-3 text-sm text-red-600">
          <p>出错了：{error}</p>
          <button className="mt-2 underline" onClick={loadSteps}>
            重试
          </button>
        </div>
      ) : loading ? (
        <p className="mt-6 text-sm text-gray-400">加载中…</p>
      ) : steps.length === 0 ? (
        <p className="mt-6 text-sm text-gray-400">还没有任何步骤，点上面的按钮加一条</p>
      ) : (
        <Timeline items={steps} onDelete={deleteStep} onEdit={editStep} />
      )}
    </main>
  );
}

