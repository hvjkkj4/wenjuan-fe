/**
 * @description 存储/设置 user token
 */

const KEY = "USER_TOKEN";

export function setToken(token: string) {
  localStorage.setItem(KEY, token);
}

export function getToken() {
  return localStorage.getItem(KEY) || "oops";
}

export function removeToken() {
  localStorage.removeItem(KEY);
}
