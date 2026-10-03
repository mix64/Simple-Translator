// LLM providers, shared by the server and the browser
// format names how a request is built: 'instruct' (chat with a system prompt + thinkingParams) or 'plamo' (PLaMo 3 Translate's PFML3 prompt).

export const PROVIDERS = {
  local: {
    label: 'Local (OpenAI-Compatible)',
    defaults: { baseUrl: 'http://localhost:8000/v1', model: '' },
    format: 'instruct',
    thinkingParams: ({ enableThinking, reasoningEffort }) => ({
      chat_template_kwargs: { enable_thinking: enableThinking },
      ...(enableThinking && reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
    }),
  },
  plamo: {
    label: 'PLaMo 3 Translate',
    defaults: { baseUrl: 'http://100.87.28.124:8080/v1', model: '' },
    format: 'plamo',
  },
};

export const DEFAULT_PROVIDER = 'local';
