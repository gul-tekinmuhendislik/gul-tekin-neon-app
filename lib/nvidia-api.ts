/**
 * NVIDIA API client for Llama models and other NVIDIA services
 * API Key: NVIDIA_API_KEY (nvapi-... format)
 */

export interface NVIDIACompletionOptions {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
  stop?: string[];
}

export interface NVIDIAMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string;
}

export interface NVIDIAChatCompletionResponse {
  id: string;
  object: "chat.completion";
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string | null;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

/**
 * Create a NVIDIA client instance
 */
export function createNVIDIAClient() {
  const apiKey = process.env.NVIDIA_API_KEY;

  if (!apiKey) {
    console.warn("NVIDIA_API_KEY not configured. NVIDIA API functions will be disabled.");
    return null;
  }

  // NVIDIA API base endpoint
  const baseUrl = "https://api.nvidia.com/v1";

  return {
    /**
     * Create a chat completion using NVIDIA's LLM
     */
    chatCompletion: async (
      messages: NVIDIAMessage[],
      options: NVIDIACompletionOptions = {}
    ): Promise<NVIDIAChatCompletionResponse> => {
      const model = options.model || "meta/llama-3.1-70b-instruct";
      const temperature = options.temperature ?? 0.7;
      const maxTokens = options.max_tokens ?? 1024;

      const response = await fetch(`${baseUrl}/chat/completions`, {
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
          stream: options.stream ?? false,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`NVIDIA API error (${response.status}): ${errorText}`);
      }

      return response.json() as Promise<NVIDIAChatCompletionResponse>;
    },

    /**
     * Create a chat completion with streaming
     */
    chatCompletionStream: async (
      messages: NVIDIAMessage[],
      options: NVIDIACompletionOptions = {}
    ): Promise<ReadableStream> => {
      const model = options.model || "meta/llama-3.1-70b-instruct";
      const temperature = options.temperature ?? 0.7;
      const maxTokens = options.max_tokens ?? 1024;

      const response = await fetch(`${baseUrl}/chat/completions`, {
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
          stream: true,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`NVIDIA API error (${response.status}): ${errorText}`);
      }

      return response.body!;
    },
  };
}

/**
 * Check if NVIDIA API is configured
 */
export function isNVIDIAConfigured(): boolean {
  return !!process.env.NVIDIA_API_KEY;
}