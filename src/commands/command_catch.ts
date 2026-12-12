import type { State } from "../state.js";

// Higher base experience = harder to catch.
// e.g. squirtle (63) ~44%, pikachu (112) ~31%, mewtwo (340) ~13%
const CATCH_DIFFICULTY = 50;

const commandCatch = async (state: State, ...args: string[]) => {
  const pokemonName = args[0];
  if (!pokemonName) {
    console.log("Usage: catch <pokemon-name>");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

  const catchChance = CATCH_DIFFICULTY / (CATCH_DIFFICULTY + pokemon.base_experience);
  if (Math.random() > catchChance) {
    console.log(`${pokemon.name} escaped!`);
    return;
  }

  state.pokedex[pokemon.name] = pokemon;
  console.log(`${pokemon.name} was caught!`);
  console.log("You may now inspect it with the inspect command.");
};

export { commandCatch };
