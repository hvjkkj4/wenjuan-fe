import axios from "axios";
import type { ResDataType } from "./ajax";

// 获取用户信息
export async function getUserInfoservice(): Promise<ResDataType> {
  const url = "/api/user/info";
  const res = (await axios.get(url)) as ResDataType;
  return res.data.data;
}

// 注册
export async function registerService(
  username: string,
  password: string,
  nickname?: string
): Promise<ResDataType> {
  const url = "/api/user/register";
  const body = { username, password, nickname: nickname || username };
  const res = (await axios.post(url, body)) as ResDataType;
  return res.data.data;
}

// 登录
export async function loginService(
  username: string,
  password: string
): Promise<ResDataType> {
  const url = "/api/user/login";
  const body = { username, password };
  const res = (await axios.post(url, body)) as ResDataType;
  return res.data.data;
}
