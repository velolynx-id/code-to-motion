import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setVideoBitrate("5M");
Config.setOffthreadVideoCacheSizeInBytes(256 * 1024 * 1024);

// Dynamic render_director.py (or CI workflow) overrides hardwareAcceleration, gl, and concurrency:
// - NVIDIA / Apple GPU workstation: --hardware-acceleration=if-possible --gl=angle --concurrency=3
// - GitHub Actions / Low-Spec CPU: --hardware-acceleration=disable --gl=swangle --concurrency=3
Config.setHardwareAcceleration("if-possible");
Config.setConcurrency(3);
