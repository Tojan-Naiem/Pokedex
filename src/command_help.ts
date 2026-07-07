import { State } from "./state.js";

export function commandHelp(
    state:State
) {
    for (const command of Object.values(state.commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
}