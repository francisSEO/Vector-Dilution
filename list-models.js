const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');
const https = require('https');

try {
    const envPath = path.join(__dirname, '.env.local');
    if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, 'utf8');
        envContent.split('\n').forEach(line => {
            const match = line.match(/^([^#=]+)=(.*)$/);
            if (match) {
                let key = match[1].trim();
                let value = match[2].trim();
                if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.slice(1, -1);
                }
                process.env[key] = value;
            }
        });
    }
} catch (e) { }

const API_KEY = process.env.GEMINI_API_KEY;

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            let output = "";
            if (json.models) {
                const geminiModels = json.models
                    .filter(m => m.name.includes('gemini') && m.supportedGenerationMethods.includes('generateContent'))
                    .map(m => m.name);

                output += "GEMINI MODELS:\n" + geminiModels.join('\n') + "\n\n";

                const embeddingModels = json.models
                    .filter(m => m.name.includes('embedding'))
                    .map(m => m.name);
                output += "EMBEDDING MODELS:\n" + embeddingModels.join('\n');
            }

            fs.writeFileSync('working-models.log', output);
            console.log("Wrote models to working-models.log");

        } catch (e) {
            console.log("Error:", e.message);
        }
    });
});
