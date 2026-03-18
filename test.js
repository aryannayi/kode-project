async function main() {
    const projectId = 'tender-piano';
    console.log("Fetching project:", projectId);
    const res1 = await fetch(`http://localhost:3000/api/project/${projectId}`);
    if (!res1.ok) { console.log("Failed to fetch project", res1.status); return; }
    const proj = await res1.json();
    const fragments = proj.fragments || [];
    const fragment = fragments[fragments.length - 1]; // latest
    if (!fragment) { console.log("No fragment found"); return; }

    console.log("Calling API sandbox for fragment:", fragment.id);
    const res2 = await fetch('http://localhost:3000/api/sandbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fragmentId: fragment.id })
    });

    const text = await res2.text();
    console.log("API Response:", res2.status, text);
}

main().catch(console.error);
