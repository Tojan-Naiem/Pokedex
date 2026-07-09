import { State } from "../core/state.js";

export async function commandExit(state: State): Promise<void> {
  console.log("Closing the Pokedex... Goodbye!");

  state.rl.close();
  state.isRunning = false;
}
