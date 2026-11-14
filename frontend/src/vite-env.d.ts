/// <reference types="vite/client" />

declare const __APP_VERSION__: string;

declare module '*.svg?react' {
  import type { FC, SVGProps } from 'react';
  const content: FC<SVGProps<SVGElement>>;
  export default content;
}

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_LEAGUE_NAME?: string;
  readonly VITE_OWNER_NAME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
