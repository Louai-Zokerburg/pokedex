import type { State } from './state.js'

const startREPL = (state: State) => {
    const { readline: rl, commands } = state;

    rl.prompt();

    rl.on("line", async (input: string) => {
        const args = cleanInput(input);

        if (args.length === 0) {
            rl.prompt();
            return;
        }

        const command = commands[args[0]];

        if (!command) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }

        try {
            await command.callback(state, ...args.slice(1));
        } catch (err) {
            console.error(err);
        }

        rl.prompt();
    });
};


const cleanInput = (input: string): string[] => {
    const words = input.toLowerCase().trim().split(" ").filter(word => word !== "")
    return words
}

export {cleanInput, startREPL}
