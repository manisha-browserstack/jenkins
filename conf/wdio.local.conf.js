import { config as baseConfig } from './wdio.browserstack.conf.js';

export const config = {
  ...baseConfig,
  services: [],
  user: undefined,
  key: undefined,
  capabilities: [{
    browserName: 'chrome',
  }],
};
