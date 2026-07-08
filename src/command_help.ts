import { State } from "./state.js";

export async function commandHelp(
    state:State
) : Promise<void> {
    for (const command of Object.values(state.commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
}