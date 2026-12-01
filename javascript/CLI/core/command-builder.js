// command-builder.js
export function createCommand({
  name,
  description = "",
  aliases = [],
  validate = null,
  execute,
}) {
  if (!name || typeof name !== "string") {
    throw new Error("O comando precisa de um 'name' válido.");
  }
  if (typeof execute !== "function") {
    throw new Error(`O comando '${name}' precisa de uma função 'execute'.`);
  }

  return {
    name,
    description,
    aliases,
    async run(ctx) {
      if (validate) {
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
