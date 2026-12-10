import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import log from "../error/log.js";

export async function loadCommands() {
  const commandDir = path.resolve(import.meta.dirname, "../commands");
  const commandFolder = await fs.readdir(commandDir, { withFileTypes: true });
  const commandFiles = commandFolder.filter(
    (file) => file.isFile() && file.name.endsWith(".js"),
  );
  try {
    const commands = await Promise.all(
      commandFiles.map(
        (file) => import(pathToFileURL(path.resolve(commandDir, file.name))),
      ),
    );
    const commandsMap = new Map();
    for (const cmd of commands) {
      if (
        commandsMap.has(
          cmd.default?.name || commandsMap.has(cmd.default.aliases?.[0]),
        )
      ) {
      }
      if (cmd.default?.name) {
        commandsMap.set(cmd.default.name, cmd);
      }
      if (cmd.default?.aliases) {
        for (const alias of cmd.default.aliases) {
          commandsMap.set(alias, cmd);
        }
      }
    }
    return commandsMap;
  } catch (err) {
    let error = new Error("Falha ao carregar os comandos.", { cause: err });
    await log(error);
    throw error;
  }
}

export default async function runCommand(commandsMap, command, ctx = {}) {
  const found = commandsMap.get(command);

  if (!found) {
    throw new Error(`Command "${command}" not found`);
  }

  if (!found.default || typeof found.default !== "object") {
    let error = new Error(
      `O comando "${command}" não possui um export default válido.`,
    );
    await log(error);
    throw error;
  }

  if (typeof found.default.run !== "function") {
    let error = new Error(
      `O comando "${command}" não possui uma função run() válida.`,
    );
    await log(error);
    throw error;
  }

  return await found.default.run(ctx);
}
