// Android/Termux-safe Remotion configuration
// Prevents Chromium GPU/SwiftShader tile multiplication and memory thrashing on 3.7 GB ARM64 devices.
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("png");
Config.setOverwriteOutput(true);
Config.setConcurrency(1);
Config.setDefaultPremountInSeconds(0.5);
Config.setChromiumOpenGlRenderer("swangle");
