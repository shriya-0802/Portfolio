/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PORTRAIT_1?: string;
  readonly VITE_PORTRAIT_2?: string;
  readonly VITE_PORTRAIT_3?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
