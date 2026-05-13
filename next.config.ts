import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config, { dev, isServer }) {
    config.plugins = config.plugins || [];

    // Velite integration — runs build() before each webpack compilation
    config.plugins.push(
      new (class VeliteWebpackPlugin {
        static started = false;
        apply(compiler: { hooks: { beforeCompile: { tapAsync: (name: string, fn: (params: unknown, cb: () => void) => void) => void } } }) {
          compiler.hooks.beforeCompile.tapAsync(
            "VeliteWebpackPlugin",
            async (_: unknown, callback: () => void) => {
              // Only build once per session in dev; always in production
              if (VeliteWebpackPlugin.started && dev) return callback();
              VeliteWebpackPlugin.started = true;
              const { build } = await import("velite");
              await build({ watch: dev && isServer });
              callback();
            }
          );
        }
      })()
    );

    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Silence the workspace root warning
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
