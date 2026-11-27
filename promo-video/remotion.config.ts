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
Config.setChromiumOpenGlRenderer("angle");
Config.setConcurrency(3);

// On Windows hybrid laptops (Intel/AMD iGPU + NVIDIA dGPU), force Chromium onto NVIDIA dGPU:
if (
  typeof (Config as { setChromiumFlags?: (f: Record<string, boolean | string>) => void }).setChromiumFlags ===
  "function"
) {
  (Config as { setChromiumFlags: (f: Record<string, boolean | string>) => void }).setChromiumFlags({
    force_high_performance_gpu: true,
  });
}
