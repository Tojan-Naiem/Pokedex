import { commandExplore } from "../commands/ command_explore.js";
import { commandCatch } from "../commands/command_catch.js";
import { commandExit } from "../commands/command_exit.js";
import { commandHelp } from "../commands/command_help.js";
import { commandInspect } from "../commands/command_inspect.js";
import { commandMap } from "../commands/command_map.js";
import { commandMapBack } from "../commands/command_mapb.js";
import { commandPokedex } from "../commands/command_pokedex.js";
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
},
pokedex:{
    name: "pokedex",
    description: "Show caught Pokemon",
    callback: commandPokedex
}

  };
}
