import type { FC } from "react";
import { useState } from "react";
import { useTitle, useRequest } from "ahooks";
import {
  Typography,
  Empty,
  Table,
  Tag,
  Button,
  Space,
  Popconfirm,
  Spin,
} from "antd";
import {
  updateQuestionService,
  deleteQuestionService,
} from "../../services/question";
import ListSearch from "../../components/ListSearch";
import useLoadQuestionListData from "../../hooks/useLoadQuestionListData";
import ListPage from "../../components/ListPage";
import styles from "./common.module.scss";

const { Title } = Typography;

const columns = [
  {
    title: "标题",
    dataIndex: "title",
  },
  {
    title: "是否发表",
    dataIndex: "isPublished",
    render: (isPublished: boolean) => {
      return isPublished ? (
        <Tag color="processing">已发布</Tag>
      ) : (
        <Tag>未发布</Tag>
      );
    },
  },
  {
    title: "答卷数量",
    dataIndex: "answerCount",
  },
  {
    title: "创建时间",
    dataIndex: "createdAt",
  },
];

interface Question {
  _id: string;
  title: string;
  isPublished: boolean;
  isStar: boolean;
  answerCount: number;
  createdAt: string;
  isDeleted: boolean;
}

const Trash: FC = () => {
  useTitle("小慕问卷-回收站");

  const {
    data = {},
    loading,
    refresh,
  } = useLoadQuestionListData({ isDeleted: true });
  const { list = [], total = 0 } = data;

  // 记录选中的 id
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  // 恢复
  const { run: recover } = useRequest(
    async () => {
      for await (const id of selectedIds) {
        const data = await updateQuestionService(id, { isDeleted: false });
        return data;
      }
    },
    {
      manual: true,
      debounceWait: 500, // 防抖
      onSuccess() {
        refresh(); // 手动刷新列表
        setSelectedIds([]);
      },
    }
  );

  // 彻底删除
  const { run: deleteQuestion } = useRequest(
    async () => await deleteQuestionService(selectedIds),
    {
      manual: true,
      onSuccess() {
        refresh();
        setSelectedIds([]);
      },
    }
  );

  const TableElem = (
    <>
      <Space style={{ marginBottom: "16px" }}>
        <Button
          type="primary"
          disabled={selectedIds.length === 0}
          onClick={recover}
        >
          恢复
        </Button>
        <Popconfirm
          title="确定彻底删除该内容？"
          description="彻底删除后不能恢复"
          okText="确定"
          cancelText="取消"
          onConfirm={deleteQuestion}
        >
          <Button danger disabled={selectedIds.length === 0}>
            彻底删除
          </Button>
        </Popconfirm>
      </Space>
      <Table
        dataSource={list}
        columns={columns}
        pagination={false}
        rowKey={(q: Question) => q._id}
        rowSelection={{
          type: "checkbox",
          onChange: (selectedRowkeys) => {
            setSelectedIds(selectedRowkeys as string[]);
          },
        }}
      />
    </>
  );

  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>回收站</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.container}>
        {loading && (
          <div style={{ textAlign: "center" }}>
            <Spin />
          </div>
        )}
        {!loading && list.length === 0 && <Empty description="没有数据" />}
        {!loading && list.length > 0 && TableElem}
      </div>
      <div className={styles.footer}>
        <ListPage total={total} />
      </div>
    </>
  );
};

export default Trash;
