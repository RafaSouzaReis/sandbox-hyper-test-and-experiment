import createBanner from "./controller/screen-controller.js";
import handleInput from "./controller/input-controller.js";
import log from "./error/log.js";
import runCommand, { loadCommands } from "./controller/commands-controller.js";

process.stdin.setEncoding("utf8");
const commandsMap = await loadCommands();

createBanner();
process.stdin.on("data", async (element) => {
  try {
    const { command, params } = handleInput(element);
    if (command) {
      await runCommand(commandsMap, command, { args: params });
    }
  } catch (error) {
    await log(error);
    process.stderr.write(`Error: ${error}\n`);
  }
  process.stdout.write("D I A M O N D➛ ");
});
