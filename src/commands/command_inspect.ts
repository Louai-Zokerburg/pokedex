import type { State } from "../state.js";

const commandInspect = async (state: State, ...args: string[]) => {
  const pokemonName = args[0];
  if (!pokemonName) {
    console.log("Usage: inspect <pokemon-name>");
    return;
  }

  const pokemon = state.pokedex[pokemonName];
  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }
  console.log("Types:");
  for (const type of pokemon.types) {
    console.log(`  - ${type.type.name}`);
  }
};

export { commandInspect };
