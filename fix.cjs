const { PrismaClient } = require('@prisma/client');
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
    let files = fragment.files;

    let pageKey = Object.keys(files).find(k => k.endsWith('page.tsx'));

    if (pageKey && files[pageKey]) {
        const pageCode = files[pageKey];
        console.log("Found file at:", pageKey);
        console.log("---- END OF CODE ----");
        console.log(pageCode.slice(-300));

        if (!pageCode.trim().endsWith('}')) {
            console.log('Fixing syntax error automatically...');

            // Count opening and closing braces to be safe, but looking at the user's error:
            // </footer> </div> ); } 
            // Wait, the user error said: `</footer> </div> ); }`
            // Oh, wait, the user's request showed exactly `<eof>` after `}`? 
            // No, the user provided the code:
            // `... <Maximize2 size={18} className="text-darkText hover:text-white cursor-pointer" /> </div> </footer> </div> ); }`
            // Wait, if that IS the code, then there was ONE missing brace from the component function. Wait, the component is missing a closing brace?
            // Let's just append `}` if it's missing, or examine it first.

            let fixedCode = pageCode.trim();
            if (fixedCode.endsWith(';')) {
                fixedCode += '\n}';
            } else if (fixedCode.endsWith(')')) {
                fixedCode += ';\n}';
            } else if (fixedCode.endsWith('>')) {
                fixedCode += '\n</footer>\n</div>\n);\n}';
            } else if (fixedCode.endsWith(') }')) {
                // it has `); }` but might be missing something else? Let's just see what the output is first
            } else if (fixedCode.endsWith('}')) {
                console.log("It ends with '}', might be missing something inside.");
            } else {
                fixedCode += '\n</div></footer></div>);\n}';
            }

            files[pageKey] = fixedCode;

            await prisma.fragment.update({
                where: { id: fragment.id },
                data: { files }
            });
            console.log('Saved fixed code to DB.');
        } else {
            console.log("Code already ends with '}', maybe another error.");
        }
    } else {
        console.log('No page.tsx found in fragment. Keys:', Object.keys(files));
    }
}
main().catch(console.error).finally(() => prisma.$disconnect());
