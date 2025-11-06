import { type FC, useState, useEffect } from "react";
import { Space, Typography } from "antd";
import { FormOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import useGetUserInfo from "../hooks/useGetUserInfo";
import { HOME_PATHNAME, MANAGE_INDEX_PATHNAME } from "../router";
import styles from "./Logo.module.scss";

const { Title } = Typography;

const Logo: FC = () => {
  const { username } = useGetUserInfo()

  const [pathname, setPathname] = useState(HOME_PATHNAME)
  useEffect(() => {
    if (username) {
      setPathname(MANAGE_INDEX_PATHNAME)
    }
  }, [username])

  return (
    <Link to={pathname}>
      <Space className={styles.container}>
        <Title>
          <FormOutlined />
        </Title>
        <Title>小慕问卷</Title>
      </Space>
    </Link>
  );
};

export default Logo;
