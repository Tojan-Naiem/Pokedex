import { createInterface, type Interface } from "readline";
import { PokeAPI, Pokemon } from "../services/pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  isRunning: boolean;
  pokeapi: PokeAPI;
  nextLocationsURL?: string;
  previousLocationsURL?: string;
  pokedex: Record<string, Pokemon>;
};
