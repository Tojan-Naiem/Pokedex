import { State } from "../core/state.js";

export async function commandCatch(
    state: State,
    pokemonName: string
): Promise<void> {

    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

     const chance = Math.random();

  const difficulty = pokemon.base_experience / 300;

  if (chance > difficulty) {
    console.log(`${pokemonName} was caught!`);

    state.pokedex[pokemonName] = pokemon;

  } else {
    console.log(`${pokemonName} escaped!`);
  }
}