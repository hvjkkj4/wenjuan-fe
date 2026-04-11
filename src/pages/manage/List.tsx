import type { FC } from "react";
import { useState, useEffect, useRef, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useTitle, useDebounceFn, useRequest } from "ahooks";
import { Typography, Spin, Empty } from "antd";
import { getQuestionListService } from "../../services/question";
import QuestionCard from "../../components/QuestionCard";
import ListSearch from "../../components/ListSearch";
import { LIST_SEARCH_PARAM_KEY, LIST_PAGE_SIZE } from "../../constant";
import styles from "./common.module.scss";

const { Title } = Typography;
interface Question {
  _id: string;
  title: string;
  isPublished: boolean;
  isStar: boolean;
  answerCount: number;
  createdAt: string;
  isDeleted: boolean;
}

const List: FC = () => {
  useTitle("小慕问卷-我的问卷");

  const [started, setStarted] = useState(false); // 是否已经开始加载（防抖，有延迟时间）
  const [page, setPage] = useState(1); // 上滑加载第2/3/...页
  const [list, setList] = useState([]); // 加载出来的条数
  const [total, setTotal] = useState(0); // 总共的条数
  const haveMoreData = list.length < total;

  const [searchParams] = useSearchParams();
  const keyword = searchParams.get(LIST_SEARCH_PARAM_KEY) || "";

  // keyword 变化时，重置信息
  useEffect(() => {
    setStarted(false);
    setPage(1);
    setList([]);
    setTotal(0);
  }, [keyword]);

  // 真正去加载
  const { run: load, loading } = useRequest(
    async () => {
      const data = await getQuestionListService({
        page,
        pageSize: LIST_PAGE_SIZE,
        keyword,
      });
      return data;
    },
    {
      manual: true,
      onSuccess(result) {
        const { list: l = [], total = 0 } = result;
        setPage(page + 1);
        setTotal(total);
        // list 是原有的，l 是新加载的
        setList(list.concat(l));
      },
    },
  );

  // 尝试去触发加载 - 防抖
  const containerRef = useRef<HTMLDivElement>(null);
  const { run: tryLoadMore } = useDebounceFn(
    () => {
      const elem = containerRef.current;
      if (elem == null) return;
      const domRect = elem.getBoundingClientRect();
      if (domRect == null) return;
      // 当 上滑加载更多 显示出来，即 bottom 小于视口高度
      const { bottom } = domRect;
      if (bottom <= document.body.clientHeight) {
        load(); // 真正加载
        setStarted(true);
      }
    },
    {
      wait: 1000,
    },
  );

  // 1. 页面加载，或 url 参数变化时，触发加载
  useEffect(() => {
    tryLoadMore();
  }, [searchParams, tryLoadMore]);

  // 2. 页面滚动时，触发加载
  useEffect(() => {
    if (haveMoreData) {
      window.addEventListener("scroll", tryLoadMore); // 防抖
    }
    return () => {
      window.removeEventListener("scroll", tryLoadMore); // 解绑事件，重要！！！
    };
  }, [searchParams, haveMoreData, tryLoadMore]);

  // loadMore Elem
  const loadMoreContentElem = useMemo(() => {
    if (!started || loading) return <Spin />;
    if (total === 0) return <Empty description="暂无数据" />;
    if (!haveMoreData) return <span>没有更多了...</span>;
    return <span>开始加载下一页</span>;
  }, [started, loading, total, haveMoreData]);

  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>我的问卷</Title>
        </div>
        <div className={styles.right}>
          <ListSearch />
        </div>
      </div>
      <div className={styles.container}>
        {list.length > 0 &&
          list.map((q: Question) => {
            const { _id } = q;
            return <QuestionCard key={_id} {...q} />;
          })}
      </div>
      <div className={styles.footer}>
        <div ref={containerRef}>{loadMoreContentElem}</div>
      </div>
    </>
  );
};

export default List;
