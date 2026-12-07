import { ENTRY_TEXT } from "./src/artifact.ts";
import { assertEntryGate } from "./src/gate.ts";
import { writeEntryArtifact } from "./src/output.ts";

assertEntryGate(ENTRY_TEXT);
writeEntryArtifact(ENTRY_TEXT);
