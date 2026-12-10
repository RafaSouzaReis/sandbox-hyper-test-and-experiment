import { buildCommand } from "../core/command-builder.js";

export default await buildCommand({
  name: "exit",
  description: "Exit command",
  aliases: ["quit", "q"],
  execute: async (ctx) => {
    process.stdout.write("Exiting...\n");
    process.exit(0);
  },
});
