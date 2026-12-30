import OpenAI from "openai";

let client;

function readRequiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is not configured.`);
  }
  return value;
}

export function getOpenAIModel() {
  return readRequiredEnv("OPENAI_MODEL");
}

export function getOpenAIClient() {
  if (!client) {
    const apiKey = readRequiredEnv("OPENAI_API_KEY");
    const parsedTimeout = Number(process.env.OPENAI_TIMEOUT_MS);
    const timeout =
      Number.isFinite(parsedTimeout) && parsedTimeout >= 1000
        ? parsedTimeout
        : 30000;

    client = new OpenAI({
      apiKey,
      timeout,
      // Fail fast; the chat UI exposes an explicit Retry action instead.
      maxRetries: 0,
    });
  }

  return client;
}
