"use client";

import { useEffect, useState } from "react";



export default function StreamDemo() {

    const [nums, setNums] = useState<number[]>([]);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const es = new EventSource("/api/tick");

        es.onmessage = (e) => {
            if (e.data === "[DONE]") {
                es.close();
                setDone(true);
                return;
            }
            setNums((prev) => [...prev, Number(e.data)]);
        };

        es.onerror = () => {
            es.close();
            setDone(true);
        };

        return () => es.close();
    }, []);

    const [round, setRound] = useState(0);

    useEffect(() => {
        setNums([]);
        setDone(false);
        const es = new EventSource(`/api/tick?r=${round}`);
        es.onmessage = (e) => {
            if (e.data === "[DONE]") {
                es.close();
                setDone(true);
                return;
            }
            setNums((prev) => [...prev, Number(e.data)]);
        };

        es.onerror = () => {
            es.close();
            setDone(true);
        };

        return () => es.close();
    }, []);

    return (
        <main className="mx-auto max-w-3xl p-8">
            <h1 className="text-2xl font-bold">SSE 演示</h1>
            <p className="mt-2 text-sm text-gray-500">共收到 {nums.length} 个</p>

            <ul className="mt-6 space-y-2">
                {nums.map((n) => (
                    <li key={n} className="rounded border px-3 py-2">
                        {n}
                    </li>
                ))}
            </ul>

            {done && <p className="mt-4 text-sm text-green-600">完成了</p>}
            <button className="mt-4 rounded bg-black px-4 py-2 text-white"
                onClick={() => setRound((r) => r + 1)}>
                再来一次
            </button>
        </main>
    );
}