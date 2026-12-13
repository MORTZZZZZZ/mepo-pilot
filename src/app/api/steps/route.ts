import {NextResponse} from "next/server";
import {db} from "@/lib/db"

export async function GET() {
    const rows = db.prepare("SELECT * FROM steps ORDER BY seq").all();
    return NextResponse.json(rows);
}

export async function POST(request: Request) {
    const body = await request.json();

    if (!body.type) {
        return NextResponse.json({ error: "缺少 type" }, { status: 400 })
    }

    const maxRow = db
    .prepare("SELECT COALESCE(MAX(seq), 0) AS maxSeq FROM steps")
    .get();
    const nextSeq = Number(maxRow?.maxSeq ?? 0) + 1;

    const result = db
    .prepare("INSERT INTO steps(seq, type, payload) VALUES (?, ?, ?)")
    .run(nextSeq, body.type, body.payload ?? "");

    const row = db
    .prepare("SELECT * FROM steps WHERE id = ?")
    .get(result.lastInsertRowid);

    return NextResponse.json(row, { status: 201 });
}

export async function DELETE(request: Request) {
    const id = Number(new URL(request.url).searchParams.get("id"));

    if(!id) {
        return NextResponse.json({ error: "缺少 id" }, { status:400 })
    }

    const result =db.prepare("DELETE FROM steps WHERE id = ?").run(id);

    if (result.changes === 0) {
        return NextResponse.json({ error: "没有这条记录" }, { status: 404 })
    }

    return NextResponse.json({deleted: id});
}

export async function PATCH(request: Request) {
    const body = await request.json();

    if(!body.id || typeof body.payload !== "string"){
        return NextResponse.json({error: "缺少 id 或 payload"}, { status: 400 });
    }

    const result = db
    .prepare("UPDATE steps SET payload = ? WHERE id = ?")
    .run(body.payload, body.id);

    if (result.changes === 0){
        return NextResponse.json({ error: "没有这条记录" }, { status: 404 });
    }

    const row = db.prepare("SELECT * FROM steps WHERE id = ?").get(body.id);
    return  NextResponse.json(row);
}