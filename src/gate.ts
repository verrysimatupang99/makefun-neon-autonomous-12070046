const MAX_ARTIFACT_BYTES = 200;

export function assertEntryGate(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry artifact must not be empty or whitespace");
  }

  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry artifact must be one line");
  }

  const bytes = new TextEncoder().encode(text).byteLength;
  if (bytes > MAX_ARTIFACT_BYTES) {
    throw new Error(`entry artifact is ${bytes} bytes; the gate allows ${MAX_ARTIFACT_BYTES}`);
  }
}
