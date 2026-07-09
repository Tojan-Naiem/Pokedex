import { commandExplore } from "./ command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { CLICommand } from "./state.js";


export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
     help: {
        name: "help",
        description: "Show help",
        callback: commandHelp
    },
    map: {
    name: "map",
    description: "Displays locations",
    callback: commandMap
},
mapb: {
    name: "mapb",
    description: "Displays previous locations",
    callback: commandMapBack
},
explore:{
  name: "explore",
  description: "Explore a location area",
  callback: commandExplore
},
catch:{
    name: "catch",
    description: "Catch a Pokemon",
    callback: commandCatch
},
inspect:
  {
    name: "inspect",
    description: "Inspect a Pokemon",
    callback: commandInspect
}

  };
}
