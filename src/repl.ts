import readline from "node:readline"
import { commandExit } from "./command_exit.js";
import { getCommands } from "./command.js";
import { State } from "./state.js";

export default function cleanInput(input:string):string []{
    let arrS:string[] =input.trim().toLowerCase().split(/\s+/);
    return arrS;
}
export function initState():State{
       const commands = getCommands();
    const rl =readline.createInterface({
input: process.stdin,
  output: process.stdout,
  prompt: "pokedex > ",
})
return {
    rl:rl,
    commands:commands
}
}

export function startREPL() {
    console.log("Welcome to the Pokedex!");
      const state=initState()

state.rl.prompt()
state.rl.on("line",(input)=>{
    const clean=cleanInput(input)
    const commandName=clean[0]
    const command=state.commands[commandName]
     if (command) {
            command.callback(state);
        } else {
            console.log("Unknown command");
        }
    state.rl.prompt()
})
}
