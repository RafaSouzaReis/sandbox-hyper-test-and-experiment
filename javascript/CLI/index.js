import createBanner from "./controller/screen-controller.js";
import runCommand from "./controller/commands-controller.js";

process.stdin.setEncoding("utf8");

createBanner();

process.stdin.on("data", (element) => {
  const text = element.trim();
  runCommand(text);
  process.stdout.write("D I A M O N D➛ ");
});
