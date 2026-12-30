import { getOpenAIClient, getOpenAIModel } from "../config/openai.js";
import {
  SUBMIT_ENQUIRY_TOOL,
  buildSystemPrompt,
} from "../knowledge/therasKnowledge.js";
import { submitEnquiry } from "./leadService.js";

const MAX_RESPONSE_ROUNDS = 3;
const MAX_OUTPUT_TOKENS = 900;

const LEAD_SUBMITTED_FALLBACK =
  "Your enquiry has been sent to The RAS. The team usually replies within one business day. If you need to add anything urgently, you can also reach them on WhatsApp at +91 96961 54450.";

export class EmptyReplyError extends Error {
  constructor() {
    super("The AI service returned an empty reply.");
    this.name = "EmptyReplyError";
  }
}

function buildInput(history, message) {
  return [
    ...history.map((item) => ({ role: item.role, content: item.content })),
    { role: "user", content: message },
  ];
}

function extractReply(response) {
  if (typeof response?.output_text === "string" && response.output_text.trim()) {
    return response.output_text.trim();
  }

  const parts = [];
  for (const item of response?.output || []) {
    if (item?.type !== "message") continue;
    for (const content of item.content || []) {
      if (content?.type === "output_text" && typeof content.text === "string") {
        parts.push(content.text);
      }
    }
  }

  return parts.join("\n").trim();
}

function parseToolArguments(rawArguments) {
  if (typeof rawArguments !== "string") return null;
  try {
    return JSON.parse(rawArguments);
  } catch {
    return null;
  }
}

/**
 * Generates one assistant reply using the OpenAI Responses API.
 * Conversation context is supplied by the client (bounded by the controller),
 * keeping the backend stateless and preventing unrelated chats from sharing
 * memory. Enquiry submission uses the existing Web3Forms delivery.
 */
export async function generateChatReply({ message, history = [] }) {
  const client = getOpenAIClient();
  const model = getOpenAIModel();
  const instructions = buildSystemPrompt();
  const tools = [SUBMIT_ENQUIRY_TOOL];

  let input = buildInput(history, message);
  let enquiryAttempted = false;
  let enquirySubmitted = false;

  try {
    for (let round = 0; round < MAX_RESPONSE_ROUNDS; round += 1) {
      const response = await client.responses.create({
        model,
        instructions,
        input,
        tools,
        store: false,
        max_output_tokens: MAX_OUTPUT_TOKENS,
      });

      const outputItems = Array.isArray(response?.output)
        ? response.output
        : [];
      const toolCalls = outputItems.filter(
        (item) =>
          item?.type === "function_call" &&
          item?.name === SUBMIT_ENQUIRY_TOOL.name,
      );

      if (toolCalls.length === 0) {
        const reply = extractReply(response);
        if (reply) return reply;
        if (enquirySubmitted) return LEAD_SUBMITTED_FALLBACK;
        throw new EmptyReplyError();
      }

      const toolOutputs = [];
      for (const call of toolCalls) {
        let result;

        if (enquiryAttempted) {
          result = {
            success: false,
            error:
              "An enquiry attempt was already made for this message. Do not call the tool again. If the previous attempt was not successful, give the visitor the direct contact options instead.",
          };
        } else {
          enquiryAttempted = true;
          const args = parseToolArguments(call.arguments);
          if (!args) {
            result = {
              success: false,
              error:
                "The enquiry details could not be read. Ask the visitor to confirm the missing details before trying again.",
            };
          } else {
            result = await submitEnquiry(args);
            if (result.success) enquirySubmitted = true;
          }
        }

        toolOutputs.push({
          type: "function_call_output",
          call_id: call.call_id,
          output: JSON.stringify(result),
        });
      }

      input = [...input, ...outputItems, ...toolOutputs];
    }

    if (enquirySubmitted) return LEAD_SUBMITTED_FALLBACK;
    throw new EmptyReplyError();
  } catch (error) {
    if (enquirySubmitted) return LEAD_SUBMITTED_FALLBACK;
    throw error;
  }
}
