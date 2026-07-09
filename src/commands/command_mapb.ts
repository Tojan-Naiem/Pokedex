import { State } from "../core/state.js";

export async function commandMapBack(state: State): Promise<void> {

    if (!state.previousLocationsURL) {
        console.log("you're on the first page");
        return;
    }

    const locations = await state.pokeapi.fetchLocations(
        state.previousLocationsURL
    );

    state.nextLocationsURL = locations.next ?? undefined;
    state.previousLocationsURL = locations.previous ?? undefined;


    for (const location of locations.results) {
        console.log(location.name);
    }
}