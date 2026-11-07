import {Config} from '@remotion/cli/config';

// MP4 H.264, listo para Instagram, TikTok, LinkedIn y YouTube
Config.setVideoImageFormat('jpeg');
Config.setCodec('h264');
Config.setCrf(18);
Config.setOverwriteOutput(true);
