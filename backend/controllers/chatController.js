import { APIConnectionError, APIConnectionTimeoutError } from "openai";
import {
  EmptyReplyError,
  generateChatReply,
} from "../services/openaiService.js";

const CONVERSATION_ID_PATTERN = /^[A-Za-z0-9_-]{8,80}$/;
const MAX_MESSAGE_CHARS = 2000;
const MAX_HISTORY_MESSAGES = 12;
const MAX_HISTORY_CHARS = 12000;
const ALLOWED_ROLES = new Set(["user", "assistant"]);

function validationError(res, error) {
  return res.status(400).json({ error, code: "VALIDATION_ERROR" });
}

function validateChatRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object." };
  }

  const { conversationId, message, history = [] } = body;

  if (
    typeof conversationId !== "string" ||
    !CONVERSATION_ID_PATTERN.test(conversationId)
  ) {
    return {
      error:
        "conversationId must be 8–80 characters using letters, numbers, hyphens or underscores.",
    };
  }

  if (typeof message !== "string") {
    return { error: "message is required." };
  }

  const cleanMessage = message.trim();
  if (!cleanMessage) {
    return { error: "Message cannot be empty." };
  }
  if (cleanMessage.length > MAX_MESSAGE_CHARS) {
    return {
      error: `Message must be ${MAX_MESSAGE_CHARS} characters or fewer.`,
    };
  }

  if (!Array.isArray(history)) {
    return { error: "history must be an array." };
  }
  if (history.length > MAX_HISTORY_MESSAGES) {
    return {
      error: `history can contain at most ${MAX_HISTORY_MESSAGES} messages.`,
    };
  }

  const cleanHistory = [];
  let historyChars = 0;

  for (const item of history) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return {
        error: "Each history item must be an object with role and content.",
      };
    }
    if (!ALLOWED_ROLES.has(item.role)) {
      return { error: "History roles must be user or assistant." };
    }
    if (typeof item.content !== "string") {
      return { error: "History content must be a string." };
    }

    const content = item.content.trim();
    if (!content) continue;
    if (content.length > MAX_MESSAGE_CHARS) {
      return {
        error: `Each history message must be ${MAX_MESSAGE_CHARS} characters or fewer.`,
      };
    }

    historyChars += content.length;
    cleanHistory.push({ role: item.role, content });
  }

  if (historyChars > MAX_HISTORY_CHARS) {
    return {
      error: `history must total ${MAX_HISTORY_CHARS} characters or fewer.`,
    };
  }

  return {
    conversationId,
    message: cleanMessage,
    history: cleanHistory,
  };
}

function logAiFailure(error) {
  // Never log the visitor's message, email address or API key.
  console.error("[chat] AI reply failed.", {
    name: error?.name || "Error",
    status: error?.status ?? null,
    code: error?.code ?? error?.error?.code ?? null,
    type: error?.error?.type ?? error?.type ?? null,
    requestId: error?.request_id ?? error?.headers?.["x-request-id"] ?? null,
  });
}

export async function sendChatMessage(req, res) {
  const parsed = validateChatRequest(req.body);
  if (parsed.error) {
    return validationError(res, parsed.error);
  }

  try {
    const reply = await generateChatReply({
      message: parsed.message,
      history: parsed.history,
    });

    return res.status(200).json({ reply });
  } catch (error) {
    if (error instanceof EmptyReplyError) {
      logAiFailure(error);
      return res.status(502).json({
        error:
          "The assistant returned an empty response. Please try again.",
        code: "AI_EMPTY_RESPONSE",
      });
    }

    // The SDK's timeout error keeps the generic `.name` "Error", so rely on
    // the exported class (with defensive fallbacks for other runtimes).
    const isTimeout =
      error instanceof APIConnectionTimeoutError ||
      error?.name === "APIConnectionTimeoutError" ||
      error?.constructor?.name === "APIConnectionTimeoutError" ||
      error?.name === "AbortError" ||
      error?.code === "ETIMEDOUT" ||
      error?.code === "UND_ERR_CONNECT_TIMEOUT";

    if (isTimeout) {
      logAiFailure(error);
      return res.status(504).json({
        error: "The assistant took too long to respond. Please try again.",
        code: "AI_TIMEOUT",
      });
    }

    const isProviderError =
      error instanceof APIConnectionError ||
      typeof error?.status === "number" ||
      error?.name === "APIConnectionError" ||
      error?.constructor?.name === "APIConnectionError";

    if (isProviderError) {
      logAiFailure(error);
      return res.status(503).json({
        error:
          "The assistant is temporarily unavailable. Please try again shortly, or reach The RAS on WhatsApp or at rishi@theras.in.",
        code: "AI_UNAVAILABLE",
      });
    }

    console.error("[chat] Unexpected error while generating a reply.", {
      name: error?.name || "Error",
    });
    return res.status(500).json({
      error: "Something went wrong. Please try again.",
      code: "INTERNAL_ERROR",
    });
  }
}
