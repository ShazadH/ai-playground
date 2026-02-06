import "dotenv/config";
import OpenAI from "openai";

const { OPENAI_API_KEY } = process.env;
// console.log("OPENAI_API_KEY:", OPENAI_API_KEY);

const client = new OpenAI({
    apiKey: OPENAI_API_KEY,
});

const stream = await client.responses.create({
    model: "gpt-4.1",
    input: "Pourquoi Heera ne Mm'a pas ramené de bruleur d'encen du qatar ?",
    temperature: 0.7,
    max_output_tokens: 250,
    stream: true,
});

for await (const event of stream) {
    if (event.delta) process.stdout.write(event.delta);
}
