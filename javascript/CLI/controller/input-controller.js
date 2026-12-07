export default function handleInput(input) {
  const parts = input.trim().split(/\s+/);
  const command = parts[0].toLowerCase(),
    params = parts.slice(1);

  return { command, params };
}
