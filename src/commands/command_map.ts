import { State } from "../core/state.js";

export async function commandMap(state: State) {

    const locations = await state.pokeapi.fetchLocations(
        state.nextLocationsURL
    );

    state.nextLocationsURL = locations.next ?? undefined;
    state.previousLocationsURL = locations.previous ?? undefined;


    for (const location of locations.results) {
        console.log(location.name);
    }
}