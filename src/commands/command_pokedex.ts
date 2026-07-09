import { State } from "../core/state.js";

export async function commandPokedex(state: State): Promise<void> {

    console.log("Your Pokedex:");

    for (const pokemonName of Object.keys(state.pokedex)) {
        console.log(` - ${pokemonName}`);
    }
}