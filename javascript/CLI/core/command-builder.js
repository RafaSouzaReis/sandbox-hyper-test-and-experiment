import log from "../error/log.js";

export async function buildCommand({
  name,
  description = "",
  aliases = [],
  validate,
  execute,
}) {
  if (!name || typeof name !== "string") {
    let error = new Error("O comando precisa de um 'name' válido.");
    await log(error);
    throw error;
  }
  if (typeof execute !== "function") {
    let error = new Error(
      `O comando '${name}' precisa de uma função 'execute'.`,
    );
    await log(error);
    throw error;
  }

  return {
    name,
    description,
    aliases,
    async run(ctx) {
      if (validate) {
        if (validate !== null && typeof validate !== "function") {
          let error = new Error(
            `O comando '${name}' possui um 'validate' inválido.`,
          );
          await log(error);
          throw error;
        }
        const check = await validate(ctx);
        if (check !== true) {
          const message =
            typeof check === "string" ? check : "Entrada inválida.";
          process.stdout.write(`${message}\n`);
          return null;
        }
      }

      return await execute(ctx);
    },
  };
}
