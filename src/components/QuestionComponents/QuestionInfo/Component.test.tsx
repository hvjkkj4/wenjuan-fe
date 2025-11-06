import Component from "./Component";
import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";

test("默认属性", () => {
  render(<Component />); // 渲染组件
  const h = screen.getByText("问卷标题"); // 根据文本获取元素
  expect(h).toBeInTheDocument();
});

test("传入属性", () => {
  render(<Component title="hello" desc="world" />);

  const h = screen.getByText("hello");
  expect(h).toBeInTheDocument();

  const p = screen.getByText("world");
  expect(p).toBeInTheDocument();
});

test("多行文字", () => {
  render(<Component desc={"a\nb\nc"} />);

  const span = screen.getByText("a");
  expect(span).toBeInTheDocument();

  expect(span).toHaveTextContent("a");
  expect(span).not.toHaveTextContent("ab"); // 被换行了
});
