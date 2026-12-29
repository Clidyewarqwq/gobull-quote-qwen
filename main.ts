import * as fs from 'fs';
import * as path from 'path';

/**
 * GoBull.ai Waitlist Quote Post Copy Utility
 * 
 * This script copies POST.json byte-for-byte to /output/POST.json.
 * It first attempts to locate POST.json relative to this script's location,
 * and falls back to the current working directory if not found.
 * 
 * Requirements:
 * - Node.js 22+
 * - Standard library only (no external dependencies)
 * - No network operations
 */

// Create output directory if it doesn't exist
const outputDir = '/output';
try {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
} catch (error) {
  console.error(`Error creating output directory '${outputDir}':`, error);
  process.exit(1);
}

// Resolve POST.json path relative to main.ts location, fall back to current working directory
const scriptDir = path.dirname(new URL(import.meta.url).pathname);
const postJsonPath = path.join(scriptDir, 'POST.json');

// Try to read from script directory first, then fallback to current working directory
let postData: Buffer;
try {
  postData = fs.readFileSync(postJsonPath);
  console.log(`Successfully read POST.json from script directory: ${postJsonPath}`);
} catch (readError) {
  console.warn(`Could not read POST.json from script directory:`, readError.message);
  console.log(`Attempting to read POST.json from current working directory...`);
  
  try {
    postData = fs.readFileSync('POST.json');
    console.log(`Successfully read POST.json from current working directory`);
  } catch (fallbackError) {
    console.error(`Error: Could not find POST.json in either script directory or current working directory.`, fallbackError);
    process.exit(1);
  }
}

// Write to /output/POST.json
try {
  fs.writeFileSync('/output/POST.json', postData);
  console.log(`Successfully copied POST.json to /output/POST.json`);
} catch (writeError) {
  console.error(`Error writing to /output/POST.json:`, writeError);
  process.exit(1);
}
