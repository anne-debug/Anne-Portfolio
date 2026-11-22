import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let a phone or tablet on the same Wi-Fi load the dev server
  // (npm run dev -- -H 0.0.0.0, then open http://<Mac's IP>:3000).
  // Without this, Next blocks the page's scripts and images for that address,
  // so the page shows up with no photos and nothing animates in.
  // Local dev only; production ignores this setting.
  allowedDevOrigins: ["10.0.0.86", "192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
};

export default nextConfig;
