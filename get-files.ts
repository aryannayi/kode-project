import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
    const fragments = await prisma.fragment.findMany({ orderBy: { createdAt: "desc" }, take: 1 });
    console.log(JSON.stringify(fragments[0].files, null, 2));
}
main();
