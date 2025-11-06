import { type FC, useCallback } from "react";
import { Typography } from "antd";
import { nanoid } from "@reduxjs/toolkit";
import { addComponent } from "../../../store/componentsReducer";
import { useDispatch } from "react-redux";
import {
  componentConfGroup,
  type ComponentConfType,
} from "../../../components/QuestionComponents";
import styles from "./ComponentLib.module.scss";

const { Title } = Typography;

function GenComponent(c: ComponentConfType) {
  const { title, type, Component, defaultProps } = c;
  const dispatch = useDispatch();

  // 使用 useCallback,缓存函数
  const handleClick = useCallback(() => {
    dispatch(
      addComponent({
        fe_id: nanoid(), // 前端生成的 id，mongoDB 不认，干脆自己自定义 id
        title,
        type,
        props: defaultProps,
      })
    );
  }, [defaultProps, dispatch, title, type]);

  return (
    <div className={styles.wrapper} onClick={handleClick}>
      <div className={styles.component}>
        <Component />
      </div>
    </div>
  );
}

const ComponentLib: FC = () => {
  return (
    <>
      {componentConfGroup.map((group, index) => {
        const { groupId, groupName, components } = group;

        return (
          <div key={groupId}>
            <Title
              level={3}
              style={{ fontSize: "15px", marginTop: index > 0 ? "11px" : "0" }}
            >
              {groupName}
            </Title>
            <div>{components.map((c) => GenComponent(c))}</div>
          </div>
        );
      })}
    </>
  );
};

export default ComponentLib;
