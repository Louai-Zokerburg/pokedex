import type { State } from "../state.js";

const commandExit = async (state: State) => {
    console.log("Closing the Pokedex... Goodbye!")
    state.pokeAPI.closeCache()
    state.readline.close()
    process.exit(0)
}


export {commandExit}
