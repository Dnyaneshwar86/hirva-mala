const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
while ((match = scriptRegex.exec(html)) !== null) {
    try {
        new Function(match[1]);
    } catch (e) {
        console.log("Syntax Error:", e.message);
        console.log("In Script:", match[1].substring(0, 50) + "...");
    }
}
