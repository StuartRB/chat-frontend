export function createMessage(text, sender) {
  return {
    id: crypto.randomUUID(),
    text,
    sender
  };
}
