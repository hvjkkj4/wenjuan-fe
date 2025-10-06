import type { FC } from "react";
import { Typography, Space, Form, Input, Checkbox, Button } from "antd";
import { useRequest } from "ahooks";
import { loginService } from "../services/user";
import { Link, useNavigate } from "react-router-dom";
import { UserAddOutlined } from "@ant-design/icons";
import { REGISTER_PATHNAME, MANAGE_INDEX_PATHNAME } from "../router/index";
import { setToken } from "../utils/user-token";
import styles from "./Login.module.scss";

const { Title } = Typography;

const Login: FC = () => {
  // 点击登录打印信息
  interface FormValues {
    username: string;
    password: string;
  }

  const nav = useNavigate();
  const { run } = useRequest(
    async (values) => {
      const { username, password } = values;
      const data = await loginService(username, password);
      return data;
    },
    {
      manual: true,
      onSuccess(result) {
        const { token = "" } = result;
        setToken(token); // 存储 token
        alert("登录成功");
        nav(MANAGE_INDEX_PATHNAME);
      },
    }
  );

  const onFinish = (values: FormValues) => {
    run(values);
  };

  return (
    <div className={styles.container}>
      <div>
        <Space>
          <Title level={2}>
            <UserAddOutlined />
          </Title>
          <Title level={2}>用户登录</Title>
        </Space>
      </div>
      <div>
        <Form
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 16 }}
          onFinish={onFinish}
        >
          <Form.Item label="用户名" name="username">
            <Input />
          </Form.Item>
          <Form.Item label="密码" name="password">
            <Input.Password />
          </Form.Item>
          <Form.Item wrapperCol={{ offset: 6, span: 16 }}>
            <Checkbox>记住我</Checkbox>
          </Form.Item>
          <Form.Item wrapperCol={{ offset: 6, span: 16 }}>
            <Space>
              <Button type="primary" htmlType="submit">
                登录
              </Button>
              <Link to={REGISTER_PATHNAME}>注册新用户</Link>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Login;
