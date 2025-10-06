import type { FC } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { MANAGE_INDEX_PATHNAME } from "../router";
import axios from "axios";
// import "../_mock/index";
import styles from "./Home.module.scss";

const Home: FC = () => {
  const { Title, Paragraph } = Typography;
  const nav = useNavigate();
  // function handleClick() {
  //   // nav("/login?a=20");
  //   nav({
  //     pathname: "/login",
  //     search: "a=20",
  //   });
  // }

  useEffect(() => {
    // fetch("/api/test")
    //   .then((res) => res.json())
    //   .then((data) => console.log("fetch data:", data));

    axios.get("/api/test").then((res) => {
      console.log("axios data:", res.data);
    });
  });

  return (
    <div className={styles.container}>
      <Title>小慕问卷</Title>
      <Paragraph>
        已累计创建问卷 100 份，发布问卷 90 份，收到答卷 980 份
      </Paragraph>
      <div>
        <Button
          type="primary"
          onClick={() => {
            nav(MANAGE_INDEX_PATHNAME);
          }}
        >
          开始使用
        </Button>
      </div>
    </div>
  );
};

export default Home;
