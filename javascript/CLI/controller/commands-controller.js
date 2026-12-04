import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

async function searchController() {
  const commandDir = path.resolve(import.meta.dirname, "../commands");
  const commandFolder = await fs.readdir(commandDir, { withFileTypes: true });
  const commandFiles = commandFolder.filter(
    (file) => file.isFile() && file.name.endsWith(".js"),
  );
  const commands = await Promise.all(
    commandFiles.map(
      (file) => import(pathToFileURL(path.resolve(commandDir, file.name))),
    ),
  );
  return commands;
}

export default async function runCommand(command, ctx = {}) {
  const commands = await searchController();

  const found = commands.find((cmd) => cmd.default?.name === command);

  if (!found) {
    throw new Error(`Command "${command}" not found`);
    return null;
  }

  if (!found.default || typeof found.default !== "object") {
    throw new Error(
      `O comando "${command}" não possui um export default válido.`,
    );
  }

  if (typeof found.default.run !== "function") {
    throw new Error(
      `O comando "${command}" não possui uma função run() válida.`,
    );
    return null;
  }

  try {
    return await found.default.run(ctx);
  } catch (error) {
    process.stderr.write(`Error running command "${command}": ${error}\n`);
    return null;
  }
}
