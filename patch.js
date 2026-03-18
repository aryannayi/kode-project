const fs = require('fs');
let code = fs.readFileSync('src/inngest/functions.ts', 'utf8');

const targetStart = "          try {";
const targetEnd = "          } catch (e) {\n            console.error(\"Gemini output was not valid JSON.\");\n            console.error(\"RAW TEXT WAS:\", text);\n          }";

const newBlock = `          try {
            // Aggressive markdown stripping
            let cleanText = text.replace(/^\\\`\\\`\\\`[a-zA-Z]*\\n?/, "");
            cleanText = cleanText.replace(/\\n?\\\`\\\`\\\`$/, "");
            cleanText = cleanText.replace(/\\\`\\\`\\\`[a-zA-Z]*\\n([\\s\\S]*?)\\\`\\\`\\\`/g, "$1");
            cleanText = cleanText.trim();

            let fileArray = [];
            try {
              fileArray = JSON.parse(cleanText);
            } catch (jsonErr) {
              console.warn("Standard JSON parse failed, attempting jsonrepair...");
              try {
                const repaired = jsonrepair(cleanText);
                fileArray = JSON.parse(repaired);
              } catch (repairErr) {
                console.warn("jsonrepair also failed! Attempting deep control character strip...");
                let superClean = cleanText.replace(/[\\u0000-\\u001F\\u007F-\\u009F]/g, "");
                superClean = superClean.replace(/\\\\"/g, '"').replace(/"/g, '\\\\"').replace(/\\\\\\\\"/g, '\\\\"');
                try {
                  const repaired2 = jsonrepair(superClean);
                  fileArray = JSON.parse(repaired2);
                } catch (finalErr) {
                  throw new Error("All JSON repair strategies failed.");
                }
              }
            }

            if (Array.isArray(fileArray)) {
              fileArray.forEach(f => {
                if (f.path && f.content) {
                  parsedFiles[f.path] = f.content;
                }
              });
            } else if (typeof fileArray === "object" && fileArray !== null) {
              parsedFiles = fileArray;
            }

            const hasPackageJson = !!parsedFiles["package.json"];
            const hasPage = Object.keys(parsedFiles).some(k => k.endsWith("page.tsx") || k.endsWith("page.js"));

            if (Object.keys(parsedFiles).length > 0 && hasPackageJson && hasPage) {
              isValid = true;
            } else {
              console.error("Missing required Next.js files in payload. Keys:", Object.keys(parsedFiles));
            }
          } catch (e) {
            console.error("Gemini output was not valid JSON.", e);
            console.error("RAW TEXT WAS:", text);
          }`;

// Find the last try block inside the text processing if-statement
const startIndex = code.indexOf(targetStart, code.indexOf('if (text) {'));
const endIndex = code.indexOf(targetEnd) + targetEnd.length;

if (startIndex !== -1 && endIndex !== -1) {
    const finalCode = code.substring(0, startIndex) + newBlock + code.substring(endIndex);
    fs.writeFileSync('src/inngest/functions.ts', finalCode);
    console.log("Successfully patched src/inngest/functions.ts");
} else {
    console.log("Failed to find replacement boundaries.");
    console.log("Start:", startIndex, "End:", endIndex);
}
