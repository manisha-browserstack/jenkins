export const config = {
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,
  services: ['browserstack'],
  capabilities: [{
    browserName: 'chrome',
    'bstack:options': {
      os: 'Windows',
      osVersion: '11',
      projectName: 'Jenkins BrowserStack Amazon Test',
      buildName: 'Build ',
      sessionName: 'Amazon Login Navigation',
    },
  }],
  specs: ['../tests/amazonLogin.test.js'],
  framework: 'mocha',
  mochaOpts: {
    timeout: 60000
  }
};
