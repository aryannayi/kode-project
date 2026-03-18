const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
    console.log("Fetching fragments...");
    const fragments = await prisma.fragment.findMany({
        orderBy: { createdAt: "desc" },
        take: 1
    });

    if (fragments.length === 0) {
        console.log("No fragments found");
        return;
    }

    const fragment = fragments[0];
    console.log("Testing with fragment ID:", fragment.id);

    try {
        const res = await fetch("http://localhost:3000/api/sandbox", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ fragmentId: fragment.id })
        });

        const text = await res.text();
        console.log("Status:", res.status);
        console.log("Response:", text);
    } catch (e) {
        console.error("Fetch error:", e);
    }
}

main().finally(() => prisma.$disconnect());
