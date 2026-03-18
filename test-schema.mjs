import fs from "fs";

async function run() {
    try {
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + process.env.GEMINI_API_KEY, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [
                        {
                            text: `You are an expert frontend React & Next.js developer. 
You must generate a complete, complex Next.js application that serves as the entire project.
- You must return an array of file objects.
- Each object must have a 'path' (e.g., 'package.json', 'app/page.tsx', 'tailwind.config.mjs') and 'content' (the raw file code).
- You MUST include a valid 'package.json' with dependencies "next", "react", "react-dom", "lucide-react", "tailwindcss", "postcss", "autoprefixer" and a script { "dev": "next dev" }.
- You MUST include 'tailwind.config.mjs' and 'postcss.config.mjs' configurations for Tailwind CSS.
- You MUST include a 'next.config.mjs' file that configures remote patterns for images (e.g., source.unsplash.com, images.unsplash.com) if you decide to use the Next.js <Image> component. This is CRITICAL to avoid unconfigured host errors.
- You MUST include 'app/layout.tsx' (which imports globals.css) and 'app/page.tsx' (the main UI).
- You MUST include 'app/globals.css' with the basic Tailwind directives (@tailwind base; @tailwind components; @tailwind utilities;).
- Use Tailwind CSS classes extensively for pro-level styling.
- Import and use 'lucide-react' for modern icons.
- Be highly comprehensive: if the user asks for a complex clone (like Amazon), build a detailed UI with multiple sub-components either inline or in dedicated files inside the 'components' folder.
- Use realistic mock data, dummy images (e.g., from unsplash), and basic interactive states (e.g., useState for shopping carts, dropdowns).
- CRITICAL: Do NOT use the Next.js <Image> component (next/image). You MUST use standard HTML <img> tags for all images to avoid Next.js unconfigured host errors.`
                        }
                    ]
                },
                contents: [
                    {
                        parts: [
                            {
                                text: "Build a Netflix-style homepage with a hero banner (use a nice, dark-mode compatible gradient here), movie sections, responsive cards, and a modal for viewing details using mock data and local state. Use dark mode."
                            }
                        ]
                    }
                ],
                generationConfig: {
                    temperature: 0.1,
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: "ARRAY",
                        description: "List of files to generate for the Next.js project",
                        items: {
                            type: "OBJECT",
                            properties: {
                                path: { type: "STRING", description: "The file path, e.g., app/page.tsx" },
                                content: { type: "STRING", description: "The raw code content of the file" }
                            },
                            required: ["path", "content"]
                        }
                    }
                }
            })
        });

        const data = await res.json();
        fs.writeFileSync('gemini-test-response.json', JSON.stringify(data, null, 2));

        // Test the parsing
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (!text) {
            console.log("Empty text. API error:", data);
            return;
        }

        let parsedFiles = {};
        const fileArray = JSON.parse(text);
        if (Array.isArray(fileArray)) {
            fileArray.forEach(f => {
                if (f.path && f.content) {
                    parsedFiles[f.path] = f.content;
                }
            });
        }

        const hasPackageJson = !!parsedFiles["package.json"];
        const hasPage = Object.keys(parsedFiles).some(k => k.endsWith("page.tsx") || k.endsWith("page.js"));

        console.log("Parsed keys:", Object.keys(parsedFiles));
        console.log("Valid?", hasPackageJson && hasPage);

    } catch (err) {
        console.error("Error:", err);
    }
}

run();
