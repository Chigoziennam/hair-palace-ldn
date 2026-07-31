/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional. Empty by default — Pearl runs on the local grounded brain. */
  readonly VITE_N8N_AI_WEBHOOK?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
