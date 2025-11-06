import Component from "./Component";
import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";

test("默认属性", () => {
  render(<Component />);

  const p = screen.getByText("多行输入");
  expect(p).toBeInTheDocument();

  const textarea = screen.getByPlaceholderText("请输入文字...");
  expect(textarea).toBeInTheDocument();
});

test("传入属性", () => {
  render(<Component title=" hello" placeholder="world" />);

  const p = screen.getByText("hello");
  expect(p).toBeInTheDocument();

  const textarea = screen.getByPlaceholderText("world");
  expect(textarea).toBeInTheDocument();
});
