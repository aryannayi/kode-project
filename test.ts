import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const f = await prisma.fragment.findFirst({
        orderBy: { createdAt: 'desc' },
        select: { id: true, files: true }
    });
    console.log("Latest Fragment ID:", f?.id);

    if (!f) return;

    console.log("Calling API...");
    const res = await fetch('http://localhost:3000/api/sandbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fragmentId: f.id })
    });

    const text = await res.text();
    console.log("API Response:", res.status, text);
}

main().catch(console.error).finally(() => prisma.$disconnect());
