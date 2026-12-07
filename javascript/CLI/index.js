import createBanner from "./controller/screen-controller.js";
import runCommand from "./controller/commands-controller.js";
import handleInput from "./controller/input-controller.js";

process.stdin.setEncoding("utf8");

createBanner();
process.stdin.on("data", async (element) => {
  const { command, params } = handleInput(element);
  try {
    if (command) {
      await runCommand(command, { args: params });
    }
  } catch (error) {
    process.stderr.write(`Error: ${error}\n`);
  }
  process.stdout.write("D I A M O N D➛ ");
});
