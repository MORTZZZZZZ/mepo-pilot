import { StepRow } from "@/lib/types";

export function Timeline({items}: {items: StepRow[]}) {
    return (
        <ul className="mt-6 space-y-2">
            {items.map((item) => (<li key={item.id}> 第 {item.seq} 步 · {item.type} </li>))}
        </ul>
    ) ;
}