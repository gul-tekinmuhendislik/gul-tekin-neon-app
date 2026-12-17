/**
 * LlamaIndex API client for data ingestion, indexing, and LLM integration
 * API Key: LLAMAINDEX_API_KEY (llx-... format)
 */

export interface LlamaIndexCompletionOptions {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  streaming?: boolean;
}

export interface LlamaIndexMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LlamaIndexChatCompletionResponse {
  message: {
    content: string;
    role: string;
  };
  additional_kwargs?: Record<string, any>;
  metadata?: Record<string, any>;
}

/**
 * Create a LlamaIndex client instance
 * LlamaIndex can be used with various LLM providers including OpenAI, Anthropic, etc.
 */
export function createLlamaIndexClient() {
  const apiKey = process.env.LLAMAINDEX_API_KEY;

  if (!apiKey) {
    console.warn("LLAMAINDEX_API_KEY not configured. LlamaIndex API functions will be disabled.");
    return null;
  }

  // LlamaIndex typically works with OpenAI-compatible or other LLM providers
  // The API key is used for the LlamaIndex cloud service or as a provider key
  const baseUrl = "https://api.llamaindex.ai";

  return {
    /**
     * Create a chat completion using LlamaIndex
     */
    chatCompletion: async (
      messages: LlamaIndexMessage[],
      options: LlamaIndexCompletionOptions = {}
    ): Promise<LlamaIndexChatCompletionResponse> => {
      const model = options.model || "gpt-4o"; // default model
      const temperature = options.temperature ?? 0.7;
      const maxTokens = options.max_tokens ?? 1024;

      const response = await fetch(`${baseUrl}/v1/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature,
          max_tokens: maxTokens,
          streaming: options.streaming ?? false,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`LlamaIndex API error (${response.status}): ${errorText}`);
      }

      return response.json() as Promise<LlamaIndexChatCompletionResponse>;
    },

    /**
     * Create embeddings using LlamaIndex
     */
    embeddings: async (text: string, model?: string) => {
      const embeddingModel = model || "text-embedding-3-small";

      const response = await fetch(`${baseUrl}/v1/embeddings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: embeddingModel,
          input: text,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`LlamaIndex embeddings error (${response.status}): ${errorText}`);
      }

      return response.json();
    },

    /**
     * Check if the API key is valid
     */
    healthCheck: async (): Promise<boolean> => {
      try {
        const response = await fetch(`${baseUrl}/v1/models`, {
          headers: {
            "Authorization": `Bearer ${apiKey}`,
          },
        });
        return response.ok;
      } catch {
        return false;
      }
    },
  };
}

/**
 * Check if LlamaIndex API is configured
 */
export function isLlamaIndexConfigured(): boolean {
  return !!process.env.LLAMAINDEX_API_KEY;
}