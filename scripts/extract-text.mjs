import fs from 'fs';
import path from 'path';

const importsDir = path.join(process.cwd(), 'src/imports');
const folders = fs.readdirSync(importsDir)
  .filter(f => fs.statSync(path.join(importsDir, f)).isDirectory());

// Sort logically based on P<number>
folders.sort((a, b) => {
    const aMatch = a.match(/^P(\d+)/);
    const bMatch = b.match(/^P(\d+)/);
    if (aMatch && bMatch) return parseInt(aMatch[1]) - parseInt(bMatch[1]);
    if (aMatch) return -1;
    if (bMatch) return 1;
    return a.localeCompare(b);
});

let fullText = '';

for (const folder of folders) {
    const tsxPath = path.join(importsDir, folder, `${folder}.tsx`);
    if (fs.existsSync(tsxPath)) {
        let content = fs.readFileSync(tsxPath, 'utf-8');

        // Extract content between return ( ... );
        let jsxContent = content.substring(content.indexOf('return ('));
        
        // Remove SVG blocks completely
        jsxContent = jsxContent.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');
        
        // Match `{ "string" }` or `{ 'string' }` or `{ \`string\` }` or raw text
        jsxContent = jsxContent.replace(/\{?`([^`]*)`\}?/gi, '$1');
        jsxContent = jsxContent.replace(/\{?"([^"]*)"\}?/gi, '$1');
        jsxContent = jsxContent.replace(/\{?'([^']*)'\}?/gi, '$1');
        
        // Remove JSX tags
        jsxContent = jsxContent.replace(/<\/?[^>]+(>|$)/g, ' ');
        
        // Decode HTML entities
        jsxContent = jsxContent.replace(/&apos;/g, "'")
                               .replace(/&quot;/g, '"')
                               .replace(/&amp;/g, '&')
                               .replace(/&nbsp;/g, ' ')
                               .replace(/&lt;/g, '<')
                               .replace(/&gt;/g, '>');

        // Split to lines and clean up whitespace
        let cleanedLines = jsxContent.split('\n')
            .map(line => line.trim().replace(/\s+/g, ' '))
            .filter(line => line.length > 0 && line !== '{' && line !== '}');
            
        // Final cleanup of residual JS artifacts
        cleanedLines = cleanedLines.filter(line => {
            if (line.includes('return ')) return false;
            if (line === ');') return false;
            if (line === '};') return false;
            if (line.startsWith('import ')) return false;
            return true;
        });

        if (cleanedLines.length > 0) {
            fullText += `\n\n=== ${folder} ===\n\n` + cleanedLines.join('\n');
        }
    }
}

fs.writeFileSync('extracted_book_text.txt', fullText.trim());
console.log(`Extraction complete! Saved to extracted_book_text.txt`);
console.log(`Total extracted size: ${(fullText.length / 1024).toFixed(2)} KB`);
