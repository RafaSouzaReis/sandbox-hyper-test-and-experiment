import fs from "node:fs";
import path from "node:path";

const logDir = path.resolve(import.meta.dirname, "log");
const logPath = path.resolve(logDir, "error.log");

async function createLogFile() {
  if (fs.existsSync(logPath)) {
    return;
  }

  await fs.promises.mkdir(logDir, {
    recursive: true,
  });
  await fs.promises.writeFile(logPath, "");
  return;
}

export default async function log(error) {
  await createLogFile();
  await fs.promises.appendFile(
    logPath,
    `${new Date().toISOString()} - ${error}\n`,
  );
}
