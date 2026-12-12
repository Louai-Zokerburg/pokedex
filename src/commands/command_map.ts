import type { State } from "../state.js";

const commandMap = async (state: State) => {
  const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
};

const commandMapBack = async (state: State) => {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
};

export { commandMap, commandMapBack };
