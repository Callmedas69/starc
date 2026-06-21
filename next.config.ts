import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Multiple lockfiles exist up the tree (D:\Harry). Pin the workspace root
  // to this project so Turbopack resolves from here.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
};

export default nextConfig;
