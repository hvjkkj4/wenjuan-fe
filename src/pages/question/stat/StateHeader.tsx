import { type FC, useRef, useMemo } from "react";
import { Space, Button, Typography, Input, Tooltip, Popover } from "antd";
import type { InputRef } from "antd";
import { CopyOutlined, LeftOutlined, QrcodeOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import useGetPageInfo from "../../../hooks/useGetPageInfo";
import styles from "./StateHeader.module.scss";

const { Title } = Typography;

const StateHeader: FC = () => {
  const nav = useNavigate();
  const { title, isPublished } = useGetPageInfo();
  const { id } = useParams();

  // 拷贝链接
  const urlInputRef = useRef<InputRef>(null);
  function copy() {
    const elem = urlInputRef.current;
    if (elem == null) return;
    elem.select(); //选中 input 的内容
    document.execCommand("copy"); // 拷贝选中内容
    alert("拷贝成功");
  }

  // function getLinkAndQRCode() {
  //   if (!isPublished) return null;

  //   // 拼接 url ,需要参考 C 端的规则
  //   const url = `http://localhost:3000/question/${id}`;

  //   // 定义二维码组件
  //   const QRCodeElem = (
  //     <div>
  //       <QRCodeSVG value={url} size={150} />
  //     </div>
  //   );

  //   return (
  //     <Space>
  //       <Input value={url} style={{ width: "300px" }} ref={urlInputRef}></Input>
  //       <Tooltip title="拷贝链接">
  //         <Button icon={<CopyOutlined />} onClick={copy}></Button>
  //       </Tooltip>
  //       <Popover content={QRCodeElem}>
  //         <Button icon={<QrcodeOutlined />}></Button>
  //       </Popover>
  //     </Space>
  //   );
  // }

  // 使用 useMemo 1.依赖项是否经常变化 2.缓存的元素创建成本是否较高
  const LinkAndQRCode = useMemo(() => {
    if (!isPublished) return null;

    // 拼接 url ,需要参考 C 端的规则
    const url = `http://localhost:3000/question/${id}`;

    // 定义二维码组件
    const QRCodeElem = (
      <div>
        <QRCodeSVG value={url} size={150} />
      </div>
    );

    return (
      <Space>
        <Input value={url} style={{ width: "300px" }} ref={urlInputRef}></Input>
        <Tooltip title="拷贝链接">
          <Button icon={<CopyOutlined />} onClick={copy}></Button>
        </Tooltip>
        <Popover content={QRCodeElem}>
          <Button icon={<QrcodeOutlined />}></Button>
        </Popover>
      </Space>
    );
  }, [id, isPublished]);

  return (
    <div className={styles["header-wrapper"]}>
      <div className={styles.header}>
        <div className={styles.left}>
          <Space>
            <Button
              type="link"
              icon={<LeftOutlined />}
              onClick={() => {
                nav(-1);
              }}
            >
              返回
            </Button>
            <Title>{title}</Title>
          </Space>
        </div>
        <div className={styles.main}>{LinkAndQRCode}</div>
        <div className={styles.right}>
          <Button
            type="primary"
            onClick={() => {
              nav(`/question/edit/${id}`);
            }}
          >
            编辑问卷
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StateHeader;
