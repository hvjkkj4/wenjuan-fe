import axios from "axios";
import { message } from "antd";
import { getToken } from "../utils/user-token";

// 创建 axios 实例
const instance = axios.create({
  timeout: 10 * 1000,
});

// request 拦截：每次请求都带上 token
instance.interceptors.request.use(
  (config) => {
    config.headers["Authorization"] = `Bearer ${getToken()}`; // JWT 固定格式
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器：统一处理 errno 和 msg
instance.interceptors.response.use((res) => {
  const resData = (res.data || {}) as ResType;
  const { errno, data, msg } = resData;
  if (errno !== 0) {
    // 错误提示
    if (msg) {
      message.error(msg);
    }
    throw new Error(msg);
  }
  return data as any;
});
export default instance;

// 定义响应数据类型
export type ResType = {
  errno: number;
  data?: ResDataType;
  msg?: string;
};
export type ResDataType = {
  [key: string]: any;
};
