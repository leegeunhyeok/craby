import type { E2EConfig } from 'e2e';
import { mobile } from '@e2e-dev/mobile';

const bundleId = process.env.E2E_APP_ID;

export default {
  tests: 'e2e/**/*.e2e.ts',
  targets: [
    {
      name: 'ios',
      engine: mobile({ platform: 'ios' }),
      app: { bundleId: bundleId ?? 'org.reactjs.native.example.Craby80' },
    },
    {
      name: 'android',
      engine: mobile({ platform: 'android' }),
      app: { bundleId: bundleId ?? 'com.craby80' },
    },
  ],
} satisfies E2EConfig;
