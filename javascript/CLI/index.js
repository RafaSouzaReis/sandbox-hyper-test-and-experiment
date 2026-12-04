import createBanner from "./controller/screen-controller.js";

process.stdin.setEncoding("utf8");

createBanner();

process.stdin.on("data", (element) => {
  const text = element.trim();

  if (text.toLowerCase().replace(/\s+/g, "") === "exit") {
    process.exit();
  }

  process.stdout.write("D I A M O N D➛ ");
});
