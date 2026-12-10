const { spawnSync } = require("node:child_process");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const androidDirectory = path.join(root, "android");
const isWindows = process.platform === "win32";
const gradleWrapper = path.join(androidDirectory, isWindows ? "gradlew.bat" : "gradlew");

const result = spawnSync(gradleWrapper, ["assembleDebug"], {
  cwd: androidDirectory,
  stdio: "inherit",
  shell: isWindows
});

if (result.error) {
  console.error(`Could not start the Android Gradle wrapper: ${result.error.message}`);
  process.exitCode = 1;
} else if (result.status !== 0) {
  process.exitCode = result.status || 1;
}
