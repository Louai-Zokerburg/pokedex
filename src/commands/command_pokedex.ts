import type { State } from "../state.js";

const commandPokedex = async (state: State) => {
  const names = Object.keys(state.pokedex);
  if (names.length === 0) {
    console.log("Your Pokedex is empty. Go catch some Pokemon!");
    return;
  }

  console.log("Your Pokedex:");
  for (const name of names) {
    console.log(` - ${name}`);
  }
};

export { commandPokedex };
