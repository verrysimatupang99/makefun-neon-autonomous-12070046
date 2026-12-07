import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function writeEntryArtifact(text: string): string {
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const artifactPath = join(outputDirectory, "entry.txt");

  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(artifactPath, text, { encoding: "utf8" });
  return artifactPath;
}
