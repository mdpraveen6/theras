import Link from "next/link";
import type { ReactNode } from "react";

type ChatMarkdownProps = {
  content: string;
  onNavigate?: () => void;
};

type Block =
  | { type: "paragraph"; lines: string[] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "heading"; level: number; text: string }
  | { type: "code"; code: string }
  | { type: "blockquote"; lines: string[] };

const INLINE_PATTERN =
  /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g;

function sanitizeHref(raw: string): string | null {
  const href = raw.trim();
  if (/^\/(?!\/)/.test(href) || href.startsWith("#")) return href;

  try {
    const url = new URL(href);
    if (["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) {
      return href;
    }
  } catch {
    // Invalid or relative URL without a leading slash: render as plain text.
  }

  return null;
}

function renderInline(
  text: string,
  keyPrefix: string,
  onNavigate?: () => void,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIndex = 0;

  INLINE_PATTERN.lastIndex = 0;

  while ((match = INLINE_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${tokenIndex}`;
    tokenIndex += 1;

    if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded-md border border-line bg-surface/80 px-1.5 py-0.5 font-mono text-[11.5px]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
      if (!link) {
        nodes.push(token);
      } else {
        const label = link[1];
        const href = sanitizeHref(link[2]);
        const linkClass =
          "font-medium text-accent-text underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent";

        if (!href) {
          nodes.push(label);
        } else if (href.startsWith("/")) {
          nodes.push(
            <Link key={key} href={href} onClick={onNavigate} className={linkClass}>
              {label}
            </Link>,
          );
        } else if (href.startsWith("#")) {
          nodes.push(
            <a key={key} href={href} className={linkClass}>
              {label}
            </a>,
          );
        } else {
          const isWebLink = href.startsWith("http://") || href.startsWith("https://");
          nodes.push(
            <a
              key={key}
              href={href}
              target={isWebLink ? "_blank" : undefined}
              rel={isWebLink ? "noopener noreferrer" : undefined}
              className={linkClass}
            >
              {label}
            </a>,
          );
        }
      }
    }

    lastIndex = INLINE_PATTERN.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function isBlockStarter(line: string): boolean {
  const trimmed = line.trim();
  return (
    !trimmed ||
    trimmed.startsWith("```") ||
    /^#{1,4}\s+/.test(trimmed) ||
    /^[-*+]\s+/.test(trimmed) ||
    /^\d+[.)]\s+/.test(trimmed) ||
    trimmed.startsWith(">") ||
    /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)
  );
}

function parseBlocks(content: string): Block[] {
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push({ type: "code", code: codeLines.join("\n") });
      continue;
    }

    const heading = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (heading) {
      blocks.push({
        type: "heading",
        level: heading[1].length,
        text: heading[2].trim(),
      });
      index += 1;
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      index += 1;
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length) {
        const item = /^\s*[-*+]\s+(.+)$/.exec(lines[index]);
        if (!item) break;
        items.push(item[1]);
        index += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length) {
        const item = /^\s*\d+[.)]\s+(.+)$/.exec(lines[index]);
        if (!item) break;
        items.push(item[1]);
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push({ type: "blockquote", lines: quoteLines });
      continue;
    }

    const paragraphLines: string[] = [];
    while (index < lines.length && !isBlockStarter(lines[index])) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }

    if (paragraphLines.length > 0) {
      blocks.push({ type: "paragraph", lines: paragraphLines });
    } else {
      index += 1;
    }
  }

  return blocks;
}

/**
 * Renders assistant Markdown as React nodes. Raw HTML is never injected:
 * anything unrecognised appears as plain text, and links are protocol-checked.
 */
export function ChatMarkdown({ content, onNavigate }: ChatMarkdownProps) {
  const blocks = parseBlocks(content);

  return (
    <div className="min-w-0 space-y-2 break-words text-[13px] leading-6 [overflow-wrap:anywhere]">
      {blocks.map((block, blockIndex) => {
        const key = `block-${blockIndex}`;

        if (block.type === "code") {
          return (
            <pre
              key={key}
              className="my-2 overflow-x-auto rounded-xl border border-line bg-surface/80 p-3 font-mono text-[12px] leading-5"
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        if (block.type === "heading") {
          const HeadingTag = block.level <= 2 ? "h3" : "h4";
          return (
            <HeadingTag
              key={key}
              className={
                block.level <= 2
                  ? "mt-3 text-[13px] font-semibold leading-5 text-foreground first:mt-0"
                  : "mt-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted first:mt-0"
              }
            >
              {renderInline(block.text, key, onNavigate)}
            </HeadingTag>
          );
        }

        if (block.type === "ul" || block.type === "ol") {
          const ListTag = block.type === "ul" ? "ul" : "ol";
          return (
            <ListTag
              key={key}
              className={
                block.type === "ul"
                  ? "my-2 list-disc space-y-1 pl-5 marker:text-accent-text first:mt-0 last:mb-0"
                  : "my-2 list-decimal space-y-1 pl-5 marker:text-accent-text first:mt-0 last:mb-0"
              }
            >
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`} className="whitespace-pre-wrap pl-0.5">
                  {renderInline(item, `${key}-${itemIndex}`, onNavigate)}
                </li>
              ))}
            </ListTag>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={key}
              className="my-2 border-l-2 border-accent/50 pl-3 text-muted"
            >
              {block.lines.map((line, lineIndex) => (
                <p key={`${key}-${lineIndex}`} className="whitespace-pre-wrap">
                  {renderInline(line, `${key}-${lineIndex}`, onNavigate)}
                </p>
              ))}
            </blockquote>
          );
        }

        return (
          <p key={key} className="whitespace-pre-wrap first:mt-0 last:mb-0">
            {block.lines.map((line, lineIndex) => (
              <span key={`${key}-${lineIndex}`}>
                {lineIndex > 0 ? <br /> : null}
                {renderInline(line, `${key}-${lineIndex}`, onNavigate)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
