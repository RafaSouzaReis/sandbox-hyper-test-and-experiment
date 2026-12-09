import fs from "node:fs/promises";
import path from "node:path";
import { inspect } from "node:util";

const logDir = path.resolve(import.meta.dirname, "log");
const logPath = path.resolve(logDir, "error.log");

export default async function log(error) {
  try {
    await fs.mkdir(logDir, { recursive: true });
    await fs.appendFile(logPath, formatErrorMessage(error));
  } catch (err) {
    process.stderr.write(`Failed to log error: ${err}\n`);
  }
}

function formatErrorMessage(error) {
  const timestamp = new Date().toISOString();
  if (error instanceof Error) {
    return `${timestamp} - Message error:${error.message}\n Path error: ${error.stack}\n Error cause: ${inspect(error.cause)}\n`;
  } else if (typeof error === "string") {
    return `${timestamp} - Message error: ${error}\n`;
  } else if (error !== undefined && error !== null) {
    try {
      return `${timestamp} - Message error: ${JSON.stringify(error)}\n`;
    } catch (err) {
      return `${timestamp} - Message error: ${inspect(error)} Failed to stringify error: ${err}\n`;
    }
  } else {
    return `${timestamp} - Message error: ${String(error)}\n`;
  }
}
