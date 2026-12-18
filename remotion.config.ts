import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setChromiumFlags({
  'no-sandbox': true,
  'disable-setuid-sandbox': true,
  'disable-dev-shm-usage': true,
});
Config.setTimeoutInMilliseconds(60000);
Config.setDelayRenderTimeoutInMilliseconds(60000);
