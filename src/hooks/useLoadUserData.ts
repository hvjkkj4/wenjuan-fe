import { useState, useEffect } from "react";
import useGetUserInfo from "./useGetUserInfo";
import { useRequest } from "ahooks";
import { getUserInfoservice } from "../services/user";
import { useDispatch } from "react-redux";
import { loginReducer } from "../store/userReducer";

function useLoadUserData() {
  const dispatch = useDispatch();
  const [waitingUserData, setWaitingUserData] = useState(true);

  // ajax 加载用户信息
  const { run } = useRequest(getUserInfoservice, {
    manual: true,
    onSuccess(result) {
      const { username, nickname } = result;
      // 存储到 redux store 中
      dispatch(loginReducer({ username, nickname }));
    },
    onFinally() {
      setWaitingUserData(false);
    },
  });

  // 判断当前 redux store 是否存在用户信息
  const { username } = useGetUserInfo();
  useEffect(() => {
    if (username) {
      setWaitingUserData(false); // 如果存在，就不加载
    } else {
      run(); // 如果没有用户信息，加载
    }
  }, [username, run]);

  return { waitingUserData };
}

export default useLoadUserData;
