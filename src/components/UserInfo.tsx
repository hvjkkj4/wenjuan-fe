import type { FC } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { useRequest } from "ahooks";
import { Button } from "antd";
// import { getUserInfoservice } from "../services/user";
import { UserOutlined } from "@ant-design/icons";
import { LOGIN_PATHNAME } from "../router";
import { removeToken } from "../utils/user-token";
import useGetUserInfo from "../hooks/useGetUserInfo";
import { useDispatch } from "react-redux";
import { logoutReducer } from "../store/userReducer";

const UserInfo: FC = () => {
  // const { data } = useRequest(getUserInfoservice);
  // const { username, nickname } = data || {};
  const { username, nickname } = useGetUserInfo();
  const dispatch = useDispatch();

  const nav = useNavigate();
  function logout() {
    dispatch(logoutReducer()); // 清空 store user 的存储
    removeToken();
    alert("退出成功");
    nav(LOGIN_PATHNAME);
  }

  const UserInfo = (
    <>
      <span style={{ color: "#e8e8e8" }}>
        <UserOutlined />
        {nickname}
      </span>
      <Button type="link" onClick={logout}>
        退出
      </Button>
    </>
  );

  const Login = <Link to={LOGIN_PATHNAME}>登录</Link>;

  // 静态数据，判断不了用户是否退出
  return <div>{username ? UserInfo : Login}</div>;
};

export default UserInfo;
