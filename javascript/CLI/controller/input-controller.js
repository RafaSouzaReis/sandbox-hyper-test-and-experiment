export default function handleInput(input) {
  if (input === null || input === undefined || input.trim() === "") {
    return null;
  }

  const text = input.trim();
  let aux = "",
    countQuote = 0;
  let mark = false;
  const parts = [];
  let tokenStart = false;

  for (const char of text) {
    if (char === '"') {
      countQuote++;
      mark = !mark;
      tokenStart = true;
      continue;
    }

    if (char === " " && !mark) {
      if (tokenStart) {
        parts.push(aux);
        aux = "";
        tokenStart = false;
      }
      continue;
    }

    tokenStart = true;
    aux += char;
  }

  if (countQuote % 2 !== 0) {
    throw new Error("Unmatched quote in input");
  }

  if (tokenStart) {
    parts.push(aux);
  }

  const command = parts[0].toLowerCase();
  const params = parts.slice(1);

  return { command, params };
}
