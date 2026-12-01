import * as fs from 'node:fs';
import * as path from 'node:path';

function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

  const inputPath = path.join(botDir, 'POST.json');
  if (!fs.existsSync(inputPath)) {
    console.error(`Error: POST.json not found at ${inputPath}`);
    process.exit(1);
  }

  let rawContent: string;
  try {
    rawContent = fs.readFileSync(inputPath, 'utf8');
  } catch (err: any) {
    console.error(`Error reading POST.json: ${err.message}`);
    process.exit(1);
  }

  let data: any;
  try {
    data = JSON.parse(rawContent);
  } catch (err: any) {
    console.error(`Error parsing JSON from POST.json: ${err.message}`);
    process.exit(1);
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    console.error('Error: POST.json content must be a JSON object.');
    process.exit(1);
  }

  if (
    typeof data.url !== 'string' ||
    (!data.url.startsWith('https://x.com/') && !data.url.startsWith('https://twitter.com/'))
  ) {
    console.error(
      'Error: POST.json must contain a "url" string starting with https://x.com/ or https://twitter.com/.'
    );
    process.exit(1);
  }

  try {
    fs.mkdirSync(outputDir, { recursive: true });
  } catch (err: any) {
    console.error(`Error creating output directory ${outputDir}: ${err.message}`);
    process.exit(1);
  }

  const outputPath = path.join(outputDir, 'POST.json');
  try {
    fs.copyFileSync(inputPath, outputPath);
  } catch (err: any) {
    console.error(`Error copying POST.json to ${outputPath}: ${err.message}`);
    process.exit(1);
  }

  console.log(`Successfully validated and copied POST.json to ${outputPath}`);
  process.exit(0);
}

main();
