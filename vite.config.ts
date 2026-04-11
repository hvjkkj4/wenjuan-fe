// import { defineConfig } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
// import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 1. 匹配所有以 "/api" 开头的请求
      "/api": {
        target: "http://localhost:3001", // 后端（Node.js/mock）的实际地址
        changeOrigin: true, // 允许跨域（关键：修改请求头的 Origin 为目标服务器地址）
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: [path.resolve(__dirname, "src/setupTests.ts")], // 用绝对路径避免解析问题
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules")) {
            // antd 单独打包
            if (id.match(/node_modules\/(antd|@ant-design)/)) {
              return "chunk-antd";
            }
            // react / react-dom 单独打包
            if (id.match(/node_modules\/(react|react-dom|scheduler)/)) {
              return "chunk-react";
            }
            // echarts / lodash 等也可以按需拆
            if (id.match(/node_modules\/(echarts|lodash)/)) {
              const pkg = id.match(/node_modules\/([^\/]+)/)?.[1];
              return `chunk-${pkg}`;
            }
            // 其余第三方统一为 vendors
            return "chunk-vendors";
          }
        },
      },
    },
    // 可选：调整 chunk 大小警告阈值
    chunkSizeWarningLimit: 2000,
  },
});
