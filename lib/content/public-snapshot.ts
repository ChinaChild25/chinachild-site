import "server-only";
import { readFile } from "node:fs";
import path from "node:path";

export const PUBLIC_CONTENT_SNAPSHOT_PATH = path.join(
  process.cwd(),
  ".generated",
  "public-content-snapshot.json",
);

export type PublicContentSnapshot = {
  version: 1;
  generatedAt: string;
  requestCount: number;
  publicWordCount: number;
  tables: {
    vocabDecks: unknown[];
    vocabDeckItems: unknown[];
    vocabTerms: unknown[];
    vocabPronunciations: unknown[];
    vocabSenses: unknown[];
    vocabExamples: unknown[];
    vocabAudioAssets: unknown[];
    vocabCharacters: unknown[];
    characterStrokeAssets: unknown[];
    grammarArticles: unknown[];
    grammarBlocks: unknown[];
    grammarTags: unknown[];
    grammarSections: unknown[];
    grammarArticleTags: unknown[];
    grammarArticleSections: unknown[];
  };
};

let snapshotPromise: Promise<PublicContentSnapshot> | undefined;

export function getPublicContentSnapshot(): Promise<PublicContentSnapshot> {
  // React dev traces promise values. Keep the full JSON string out of the RSC payload.
  snapshotPromise ??= new Promise<PublicContentSnapshot>((resolve, reject) => {
    readFile(PUBLIC_CONTENT_SNAPSHOT_PATH, "utf8", (error, raw) => {
      if (error) return reject(error);
      try {
        const snapshot = JSON.parse(raw) as PublicContentSnapshot;
        if (snapshot.version !== 1 || snapshot.publicWordCount !== snapshot.tables.vocabTerms.length) {
          throw new Error("Invalid public content snapshot. Run the build snapshot generator again.");
        }
        resolve(snapshot);
      } catch (cause) {
        reject(cause);
      }
    });
  });
  return snapshotPromise;
}
