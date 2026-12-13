import { StepRow } from "@/lib/types";

export function Timeline({
    items,
    onDelete,
    onEdit
}: {
    items: StepRow[];
    onDelete: (id: number) => void;
    onEdit: (step: StepRow) => void;
}) {
    return (
        <ul className="mt-6 space-y-2">
        {items.map((item) => (
           <li key={item.id} className="flex items-center justify-between border-b py-2">
             <span>第 {item.seq} 步 · {item.type} · {item.payload}</span>
             <span className="flex gap-2">
                <button className="text-sm text-blue-600" onClick={() => onEdit(item)}>
                改
                </button>
                <button className="text-sm text-red-500" onClick={() => onDelete(item.id)}>
                删除
                </button>
            </span>
           </li>
        ))}
        </ul>
    );
}