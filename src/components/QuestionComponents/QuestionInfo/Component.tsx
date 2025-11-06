import type { FC } from "react";
import { Typography } from "antd";
import {
  type QuestionInfoPropsType,
  QuestionInfoDefaultProps,
} from "./interface";

const { Title, Paragraph } = Typography;
const Component: FC<QuestionInfoPropsType> = (props: QuestionInfoPropsType) => {
  const { title, desc = "" } = { ...QuestionInfoDefaultProps, ...props };

  const descTextList = desc?.split("\n");
  return (
    <div style={{ textAlign: "center" }}>
      <Title style={{ fontSize: "24px" }}>{title}</Title>
      <div style={{ marginBottom: 4 }}>
        <Paragraph>
          {descTextList.map((d, index) => (
            <span key={index}>
              {index > 0 && <br />}
              {d}
            </span>
          ))}
        </Paragraph>
      </div>
    </div>
  );
};

export default Component;
