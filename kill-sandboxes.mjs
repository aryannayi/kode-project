import { Sandbox } from "@e2b/code-interpreter";
import dotenv from "dotenv";

dotenv.config({ path: '.env' });

async function killAll() {
    try {
        const sandboxes = await Sandbox.list();
        console.log(`Found ${sandboxes.length} active sandboxes.`);

        if (sandboxes.length === 0) {
            console.log("No sandboxes to kill.");
            return;
        }

        const killPromises = sandboxes.map(async (sb) => {
            console.log(`Killing sandbox: ${sb.sandboxId}`);
            try {
                await Sandbox.kill(sb.sandboxId);
                console.log(`Successfully killed: ${sb.sandboxId}`);
            } catch (e) {
                console.error(`Failed to kill ${sb.sandboxId}:`, e.message);
            }
        });

        await Promise.all(killPromises);
        console.log("Finished cleaning up sandboxes.");
    } catch (error) {
        console.error("Error listing/killing sandboxes:", error);
    }
}

killAll();
