import type { State } from "../state.js";

const commandExplore = async (state: State, ...args: string[]) => {
  const areaName = args[0];
  if (!areaName) {
    console.log("Usage: explore <location-area-name>");
    return;
  }

  console.log(`Exploring ${areaName}...`);
  const location = await state.pokeAPI.fetchLocation(areaName);

  console.log("Found Pokemon:");
  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
};

export { commandExplore };
