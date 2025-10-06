import type { FC } from "react";
import { Space, Typography } from "antd";
import { FormOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import styles from "./Logo.module.scss";

const Logo: FC = () => {
  const { Title } = Typography;
  return (
    <Link to="/">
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
