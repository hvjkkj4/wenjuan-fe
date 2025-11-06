import { type FC } from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { STAT_COLORS } from "../../../constant";

const data01 = [
  { name: "GroupA", value: 400 },
  { name: "GroupB", value: 300 },
  { name: "GroupC", value: 300 },
  { name: "GroupD", value: 200 },
  { name: "GroupE", value: 100 },
  { name: "GroupF", value: 500 },
];
const PieDemo: FC = () => {
  return (
    <div style={{ width: "300px", height: "400px" }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            dataKey="value"
            data={data01}
            cx="50%" // x 轴的偏移
            cy="50%" // y 轴的偏移
            outerRadius={50} // 圆的半径
            fill="#8884d8"
            label={(i) => `${i.name}:${i.value}`}
          >
            {data01.map((i, index) => {
              return <Cell key={index} fill={STAT_COLORS[index]}></Cell>;
            })}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieDemo;
