const encoder = new TextEncoder();

export async function GET() {
    const stream = new ReadableStream({
        async start(controller) {
            for (let i = 1; i <= 10; i++) {
                controller.enqueue(encoder.encode(`data: ${i}\n\n`));
                await new Promise((r) => setTimeout(r, 1000));
            }
            controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
            controller.close();
        }
    })

    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            "Connection": "keep-alive"
        }
    })
}


