import { buildCommand } from "../core/command-builder.js";

export default await buildCommand({
  name: "ping",
  description: "Ping command",
  aliases: ["p"],
  validate: (ctx) => {
    if (!ctx) {
      throw new Error("Context is required for the ping command");
    }
    process.stdout.write(
      "Ping command validated successfully -> parametro: " +
        JSON.stringify(ctx) +
        "\n",
    );
    return true;
  },
  execute: async (ctx) => {
    process.stdout.write("Pong\n");
  },
});
