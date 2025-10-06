import type { FC, ChangeEvent } from "react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { Input } from "antd";
import { LIST_SEARCH_PARAM_KEY } from "../constant/index";

const { Search } = Input;

const ListSearch: FC = () => {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [value, setValue] = useState("");
  // 输入框同步到网址
  function onSearch() {
    nav({
      pathname,
      search: `${LIST_SEARCH_PARAM_KEY}=${value}`,
    });
  }
  // 网址同步到输入框
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const curVal = searchParams.get(LIST_SEARCH_PARAM_KEY) || "";
    setValue(curVal);
  }, [searchParams]);

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }
  return (
    <Search
      size="large"
      allowClear
      placeholder="请输入关键字"
      value={value}
      onSearch={onSearch}
      onChange={onChange}
      style={{ width: "260px" }}
    />
  );
};

export default ListSearch;
