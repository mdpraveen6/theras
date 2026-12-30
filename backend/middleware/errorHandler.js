export function notFoundHandler(req, res) {
  res.status(404).json({
    error: "Not found.",
    code: "NOT_FOUND",
  });
}

export function errorHandler(error, _req, res, _next) {
  if (res.headersSent) return;

  if (error?.type === "entity.too.large" || error?.status === 413) {
    return res.status(413).json({
      error: "The request is too large.",
      code: "PAYLOAD_TOO_LARGE",
    });
  }

  if (error?.type === "entity.parse.failed" || error instanceof SyntaxError) {
    return res.status(400).json({
      error: "The request body must be valid JSON.",
      code: "INVALID_JSON",
    });
  }

  console.error("[chat-backend] Unhandled request error.");
  return res.status(500).json({
    error: "Something went wrong. Please try again.",
    code: "INTERNAL_ERROR",
  });
}
