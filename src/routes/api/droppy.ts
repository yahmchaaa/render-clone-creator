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

export const Route = createFileRoute("/api/droppy")({
  server: {
    handlers: {
      POST: async ({ request }) => {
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
