const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
    const f = await prisma.fragment.findFirst({ orderBy: { createdAt: 'desc' }, select: { id: true } });
    if (f) {
        console.log("Fragment ID:", f.id);
        const res = await fetch('http://localhost:3000/api/sandbox', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fragmentId: f.id })
        });
        console.log("Status:", res.status);
        console.log("Text:", await res.text());
    } else {
        console.log("No fragment found");
    }
}
main().finally(() => prisma.$disconnect());
