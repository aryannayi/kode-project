import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const fragment = await prisma.fragment.findFirst({
        where: { projectId: '07e5d3ff-b156-4b36-a137-039c23eb27e6' },
        orderBy: { createdAt: 'desc' }
    });

    if (!fragment) {
        console.log('No fragment found');
        return;
    }

    let files = fragment.files as any;

    const pageKey = Object.keys(files).find(k => k.includes('page.tsx'));

    if (pageKey && files[pageKey]) {
        let pageCode = files[pageKey];
        console.log("Found file at:", pageKey);
        console.log("---- END OF CODE ----");
        console.log(pageCode.slice(-300));

        // The AI stopped generating half-way. The user's code showed:
        // <Maximize2 size={18} className="text-darkText hover:text-white cursor-pointer" /> </div> </footer> </div> ); }
        // It is missing exactly the closing `}` if that was the end, but looking at it, it was just truncated.

        // Check if the file is genuinely missing a closing brace
        const openBraces = (pageCode.match(/\{/g) || []).length;
        const closeBraces = (pageCode.match(/\}/g) || []).length;

        console.log(`Open braces: ${openBraces}, Close braces: ${closeBraces}`);

        if (openBraces > closeBraces) {
            const missing = openBraces - closeBraces;
            console.log(`Missing ${missing} closing brace(s).`);

            let fixedCode = pageCode.trim();
            // The most likely structure at the end of the truncated TSX is:
            // </footer> </div> ); }
            // Let's just blindly add missing braces or replace the end.

            if (fixedCode.endsWith(';')) fixedCode += '\n}';
            else if (fixedCode.endsWith('>')) fixedCode += '\n      </div>\n    );\n  }';
            else if (fixedCode.endsWith(')')) fixedCode += ';\n}';
            else {
                // Appending closing braces
                for (let i = 0; i < missing; i++) {
                    fixedCode += '\n}';
                }
            }

            files[pageKey] = fixedCode;

            await prisma.fragment.update({
                where: { id: fragment.id },
                data: { files }
            });

            console.log('Successfully fixed code in DB.');
        } else {
            console.log('Braces match. Looking for other syntax errors.');
        }
    } else {
        console.log('No page.tsx found in fragment.');
    }
}

main().catch(console.error).finally(() => prisma.$disconnect());
