import { Config } from "@remotion/cli/config";

// Base Remotion config intentionally leaves OpenGL and hardware acceleration
// unset so render_director.py (local GPU vs CPU) and GitHub Actions (--gl=swangle)
// control acceleration dynamically at runtime.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setMuted(true);
