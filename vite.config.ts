import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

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
});
