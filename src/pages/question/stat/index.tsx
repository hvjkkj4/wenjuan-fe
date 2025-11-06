import { type FC, useState } from "react";
import { Spin, Result, Button } from "antd";
import { useTitle } from "ahooks";
import { useNavigate } from "react-router-dom";
import StateHeader from "./StateHeader.tsx";
import ComponentList from "./ComponentList.tsx";
import PageStat from "./PageStat.tsx";
import ChartStat from "./ChartStat.tsx";
import useLoadQuestionData from "../../../hooks/useLoadQuestionData.ts";
import useGetPageInfo from "../../../hooks/useGetPageInfo.ts";
import styles from "./index.module.scss";

const Stat: FC = () => {
  const nav = useNavigate();
  const { loading } = useLoadQuestionData();
  const { title, isPublished } = useGetPageInfo();

  // 状态提升
  const [selectedComponentId, setSelectedComponentId] = useState("");
  const [selectedComponentType, setSelectedComponentType] = useState("");

  // 修改标题
  useTitle(`问卷统计-${title}`);

  const loadingElem = (
    <div style={{ textAlign: "center", marginTop: 60 }}>
      <Spin />
    </div>
  );

  function genContentElem() {
    if (typeof isPublished === "boolean" && !isPublished) {
      return (
        <div style={{ flex: "1" }}>
          <Result
            status="warning"
            title="该页面尚未发布"
            extra={
              <Button type="primary" onClick={() => nav(-1)}>
                回到首页
              </Button>
            }
          ></Result>
        </div>
      );
    } else {
      return (
        <>
          <div className={styles.left}>
            <ComponentList
              selectedComponentId={selectedComponentId}
              setSelectedComponentId={setSelectedComponentId}
              setSelectedComponentType={setSelectedComponentType}
            />
          </div>
          <div className={styles.main}>
            <PageStat
              selectedComponentId={selectedComponentId}
              setSelectedComponentId={setSelectedComponentId}
              setSelectedComponentType={setSelectedComponentType}
            />
          </div>
          <div className={styles.right}>
            <ChartStat
              selectedComponentId={selectedComponentId}
              selectedComponentType={selectedComponentType}
            />
          </div>
        </>
      );
    }
  }

  return (
    <div className={styles.container}>
      <div>
        <StateHeader />
      </div>
      <div className={styles["container-wrapper"]}>
        {loading && loadingElem}
        {!loading && <div className={styles.content}>{genContentElem()}</div>}
      </div>
    </div>
  );
};

export default Stat;
