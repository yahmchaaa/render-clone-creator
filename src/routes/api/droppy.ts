import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayResponseHeaders,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "@/lib/ai-gateway.server";
import { buildDroppySystemPrompt } from "@/lib/droppy.server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit.server";

// Basic abuse protection (BILLING_LIVE stays false; this caps abuse, not access).
const DROPPY_RATE_LIMIT = 15; // messages per window
const DROPPY_RATE_WINDOW_MS = 60_000; // one minute
const MAX_MESSAGES = 40; // per request
const MAX_TOTAL_CHARS = 20_000; // summed over the message array

export const Route = createFileRoute("/api/droppy")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const clientIp = getClientIp(request);
        const rate = checkRateLimit(`droppy:${clientIp}`, DROPPY_RATE_LIMIT, DROPPY_RATE_WINDOW_MS);
        if (!rate.allowed) {
          return new Response(
            "Droppy's catching up — you're sending messages a little too fast. Give it a few seconds and try again.",
            {
              status: 429,
              headers: {
                "content-type": "text/plain; charset=utf-8",
                "retry-after": String(rate.retryAfterSeconds),
              },
            },
          );
        }

        const lovableApiKey = process.env["LOVABLE_API_KEY"];
        if (!lovableApiKey) {
          return Response.json(
            { error: "Droppy isn't configured yet (missing AI key)." },
            { status: 500 },
          );
        }

        let messages: UIMessage[];
        try {
          const body = (await request.json()) as { messages?: UIMessage[] };
          if (!Array.isArray(body.messages)) throw new Error("bad shape");
          messages = body.messages;
        } catch {
          return Response.json(
            { error: "Expected { messages: UIMessage[] }." },
            { status: 400 },
          );
        }

        // Keep prompt size bounded: cap message count and total payload length.
        if (messages.length > MAX_MESSAGES) {
          return Response.json(
            { error: "That conversation got too long — start a fresh chat." },
            { status: 400 },
          );
        }
        const totalChars = messages.reduce((n, m) => n + JSON.stringify(m).length, 0);
        if (totalChars > MAX_TOTAL_CHARS) {
          return Response.json({ error: "That message is too large to send." }, { status: 400 });
        }

        const initialRunId = getLovableAiGatewayRunId(request);
        const runIdFetch = createLovableAiGatewayRunIdFetch(initialRunId);
        const lovable = createOpenAI({
          baseURL: "https://ai.gateway.lovable.dev/v1",
          apiKey: lovableApiKey,
          headers: {
            "Lovable-API-Key": lovableApiKey,
            "X-Lovable-AIG-SDK": "vercel-ai-sdk",
          },
          fetch: runIdFetch.fetch,
        });

        try {
          const result = streamText({
            model: lovable.responses("openai/gpt-5.6-sol"),
            system: buildDroppySystemPrompt(),
            messages: await convertToModelMessages(messages),
            abortSignal: request.signal,
            providerOptions: {
              openai: {
                forceReasoning: true,
                reasoningEffort: "low",
                reasoningSummary: "auto",
                store: false,
                include: ["reasoning.encrypted_content"],
              },
            },
          });

          const response = result.toUIMessageStreamResponse({
            sendReasoning: true,
            headers: getLovableAiGatewayResponseHeaders(undefined, {
              ...(initialRunId
                ? { "X-Lovable-AIG-Run-ID": initialRunId }
                : {}),
            }),
          });
          return withLovableAiGatewayRunIdHeader(response, runIdFetch);
        } catch (error) {
          if (
            error instanceof DOMException
              ? error.name === "AbortError"
              : error instanceof Error && error.name === "AbortError"
          ) {
            return new Response(null, { status: 499 });
          }
          console.error("Droppy request failed:", error);
          return Response.json(
            {
              error:
                error instanceof Error
                  ? error.message
                  : "Droppy hit a snag. Try again.",
            },
            { status: 502 },
          );
        }
      },
    },
  },
});
