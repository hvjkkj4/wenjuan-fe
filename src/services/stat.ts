import axios from "axios";
import type { ResDataType } from "./ajax";

// 获取问卷的统计列表
export async function getQuestionStatListService(
  questionId: string,
  opt: { page: number; pageSize: number }
): Promise<ResDataType> {
  const url = `/api/stat/${questionId}`;
  const res = await axios.get(url, { params: opt });
  return res.data.data as ResDataType;
}

// 获取单个组件统计数据汇总
export async function getComponentStatService(
  questionId: string,
  componentId: string
): Promise<ResDataType> {
  const url = `/api/stat/${questionId}/${componentId}`;
  const res = await axios.get(url);
  return res.data.data as ResDataType;
}
