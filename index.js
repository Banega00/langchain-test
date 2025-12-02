import { Ollama } from "@langchain/ollama";

const ollama = new Ollama({
  baseUrl: "http://localhost:11434", // Default value
  model: "llama3", // Default model
});

async function main() {
  try {
    console.log("Sending request to Ollama...");
    const stream = await ollama.stream(
      `Why is the sky blue?`
    );

    const chunks = [];
    for await (const chunk of stream) {
      chunks.push(chunk);
      process.stdout.write(chunk);
    }
    console.log("\n\nDone!");
  } catch (e) {
    console.error("Error connecting to Ollama:", e.message);
    console.log("Make sure Ollama is running and the model 'llama3' is pulled.");
  }
}

main();
