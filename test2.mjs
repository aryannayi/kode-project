import fs from 'fs';
import { jsonrepair } from 'jsonrepair';

async function run() {
    const req = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + process.env.GEMINI_API_KEY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            systemInstruction: { parts: [{ text: 'Return ONLY a JSON dictionary where the key is the filename and the value is the raw file code.' }] },
            contents: [{ parts: [{ text: 'build a complex netflix ui' }] }],
            generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
        })
    });

    const d = await req.json();
    let txt = d?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    txt = txt.replace(/^```[a-zA-Z]*\n?/, '').replace(/\n?```$/, '').replace(/```[a-zA-Z]*\n([\s\S]*?)```/g, '$1').trim();

    try {
        JSON.parse(txt);
        console.log('Success (Native Parse)');
    } catch (e) {
        console.log('Native parse failed:', e.message);
        try {
            const repaired = jsonrepair(txt);
            JSON.parse(repaired);
            console.log('Success (JSONRepair)');
        } catch (e2) {
            console.log('JSONRepair completely failed:', e2.message);
            fs.writeFileSync('failed-payload.json', txt);
        }
    }
}

run();
