import fs from "fs";

async function testGemini() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("No API key found in process.env");
        return;
    }

    const prompt = "build amazon clone";

    const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
        apiKey,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [
                        {
                            text: `You are an expert frontend React developer. 
You must generate a single, complete, and complex React component file that serves as the entire application.
- Do NOT use markdown code blocks (no \`\`\`jsx or \`\`\`react).
- Do NOT return JSON. Return ONLY raw Javascript/React code.
- Always implement an 'export default' for your main component.
- Import and use 'lucide-react' for modern icons.
- Use Tailwind CSS classes for styling.
- Be highly comprehensive: if the user asks for a complex clone (like Amazon), build a detailed UI with multiple inline sub-components, realistic mock data, dummy images (e.g., from unsplash), and local state interactions (e.g., shopping cart logic).
- NO conversational text. ONLY CODE.`,
                        },
                    ],
                },
                contents: [
                    {
                        parts: [
                            {
                                text: prompt,
                            },
                        ],
                    },
                ],
                generationConfig: {
                    temperature: 0.1,
                },
            }),
        }
    );

    const data = await response.json();
    let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    fs.writeFileSync("gemini-error.json", JSON.stringify(data, null, 2));

    if (text) {
        text = text.replace(/^```[a-zA-Z]*\n?/, "");
        text = text.replace(/\n?```$/, "");
        text = text.replace(/```[a-zA-Z]*\n([\s\S]*?)```/g, "$1");
        text = text.trim();

        let isValid = false;
        if (text.includes("export default")) {
            isValid = true;
        }

        console.log("IS VALID:", isValid);

        fs.writeFileSync("test-output.js", text);
        console.log("Wrote test-output.js");
    } else {
        console.error("FAIL: No text returned");
    }
}

testGemini();
