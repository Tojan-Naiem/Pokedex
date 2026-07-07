import readline from "node:readline"
import { commandExit } from "./command_exit.js";
import { getCommands } from "./command.js";

export default function cleanInput(input:string):string []{
    let arrS:string[] =input.trim().toLowerCase().split(/\s+/);
    return arrS;
}

export function startREPL() {
    console.log("Welcome to the Pokedex!");
        const commands = getCommands();
    const rl =readline.createInterface({
input: process.stdin,
  output: process.stdout,
  prompt: "pokedex > ",
})

rl.prompt()
rl.on("line",(input)=>{
    const clean=cleanInput(input)
    const commandName=clean[0]
    const command=commands[commandName]
     if (command) {
            command.callback(commands);
        } else {
            console.log("Unknown command");
        }
    rl.prompt()
})
}
