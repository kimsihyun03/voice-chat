const fs = require("fs");
const { OpenAI } = require("openai");


const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


async function sttFromFile(filePath) {
const res = await openai.audio.transcriptions.create({
file: fs.createReadStream(filePath),
model: "whisper-1",
});
return res.text;
}


async function gptReply(prompt) {
const res = await openai.chat.completions.create({
model: "gpt-4o-mini",
messages: [{ role: "user", content: prompt }],
});
return res.choices[0].message.content;
}


module.exports = { sttFromFile, gptReply };