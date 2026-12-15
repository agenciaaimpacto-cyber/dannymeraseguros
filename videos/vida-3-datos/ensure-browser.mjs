import { ensureBrowser } from "@remotion/renderer";

const version = process.argv[2];
try {
  const result = await ensureBrowser({
    chromeMode: "headless-shell",
    logLevel: "verbose",
    onBrowserDownload: () => ({
      version,
      onProgress: (downloaded, total) => {
        console.log(`progress ${downloaded}/${total}`);
      },
    }),
  });
  console.log("RESULT:", JSON.stringify(result));
} catch (e) {
  console.error("FAILED:", e.message);
  process.exit(1);
}
