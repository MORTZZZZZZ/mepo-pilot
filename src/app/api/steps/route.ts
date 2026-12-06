import {NextResponse} from "next/server";
import {db} from "@/lib/db"

export async function GET() {
    const rows = db.prepare("SELECT * FROM steps ORDER BY seq").all();
    return NextResponse.json(rows);
}

export async function POST(request: Request) {
    const body = await request.json();

    if (!body.seq || !body.type) {
        return NextResponse.json({ error: "缺少 seq 或 type" }, { status: 400 })
    }

    const result = db
    .prepare("INSERT INTO steps(seq, type, payload) VALUES (?, ?, ?)")
    .run(body.seq, body.type, body.payload);

    const row = db
    .prepare("SELECT * FROM steps WHERE id = ?")
    .get(result.lastInsertRowid);

    return NextResponse.json(row, { status: 201 });
}