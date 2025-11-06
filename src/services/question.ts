import axios from "axios";
import type { ResDataType } from "./ajax";

type SearchOption = {
  keyword: string;
  isStar: boolean;
  isDeleted: boolean;
  page: number; // 当前页数
  pageSize: number; //一页几条数据
};

// 获取单个问卷信息
export async function getQuestionService(id: string): Promise<ResDataType> {
  const url = `/api/question/${id}`;
  const res = await axios.get(url);
  return res.data.data as ResDataType;
}

// 创建问卷
export async function createQuestionService(): Promise<ResDataType> {
  const url = "/api/question";
  const res = await axios.post(url);
  return res.data.data as ResDataType;
}

// 获取（查询）问卷列表信息
export async function getQuestionListService(
  opt: Partial<SearchOption>
): Promise<ResDataType> {
  const url = "/api/question";
  const res = await axios.get(url, { params: opt }); // axios.get 能自己拼接字符串
  return res.data.data as ResDataType;
}

// 更新单个问卷
export async function updateQuestionService(
  id: string,
  opt: { [key: string]: unknown }
): Promise<ResDataType> {
  const url = `/api/question/${id}`;
  const res = (await axios.patch(url, opt)) as ResDataType;
  return res.data.data;
}

// 复制问卷
export async function duplicateQuestionService(
  id: string
): Promise<ResDataType> {
  const url = `/api/question/duplicate/${id}`;
  const res = (await axios.post(url)) as ResDataType;
  return res.data.data;
}

// 批量彻底删除问卷
export async function deleteQuestionService(
  ids: string[]
): Promise<ResDataType> {
  const url = "/api/question";
  const res = (await axios.delete(url, { data: { ids } })) as ResDataType;
  return res.data.data;
}
