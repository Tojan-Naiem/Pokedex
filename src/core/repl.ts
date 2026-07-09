import readline from "node:readline";
import { commandExit } from "../commands/command_exit.js";
import { getCommands } from "./command.js";
import { State } from "./state.js";
import { PokeAPI } from "../services/pokeapi.js";

export default function cleanInput(input: string): string[] {
  let arrS: string[] = input.trim().toLowerCase().split(/\s+/);
  return arrS;
}
export function initState(): State {
  const commands = getCommands();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "pokedex > ",
  });

  return {
    rl: rl,
    commands: commands,
    pokeapi: new PokeAPI(),
    nextLocationsURL: undefined,
    previousLocationsURL: undefined,
    isRunning: true,
    pokedex: {}
  };
}

export function startREPL() {
  console.log("Welcome to the Pokedex!");
  const state = initState();

  state.rl.prompt();
  state.rl.on("line", async (input) => {
    const clean = cleanInput(input);
    const commandName = clean[0];
    const args = clean.slice(1);
    const command = state.commands[commandName];
    
    if (command) {
      await command.callback(state,...args);
    } else {
      console.log("Unknown command");
    }

    if (state.isRunning) {
      state.rl.prompt();
    }
  });
}
