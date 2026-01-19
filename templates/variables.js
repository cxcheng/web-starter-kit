import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

function replaceInFile(filePath, replacements) {
	let content = readFileSync(filePath, 'utf8');
	let originalContent = content;

	for (const [key, value] of Object.entries(replacements)) {
		const regex = new RegExp(key, 'g'); // global replace
		content = content.replace(regex, value);
	}

	if (content !== originalContent) {
		writeFileSync(filePath, content, 'utf8');
		console.log(`Updated: ${filePath}`);
	}
}

function traverseAndReplace(folder, replacements) {
	const entries = readdirSync(folder, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = join(folder, entry.name);

		if (entry.isDirectory()) {
			traverseAndReplace(fullPath, replacements);
		} else if (entry.isFile()) {
			try {
				replaceInFile(fullPath, replacements);
			} catch (err) {
				console.warn(`Skipping ${fullPath}: ${err.message}`);
			}
		}
	}
}

function main() {
	if (process.argv.length < 4) {
		console.error('Usage: node replace_keys.js <replacements.json> <target_folder>');
		process.exit(1);
	}

	const jsonFile = process.argv[2];
	const targetFolder = process.argv[3];

	const replacements = JSON.parse(readFileSync(jsonFile, 'utf8'));
	traverseAndReplace(targetFolder, replacements);
}

main();
