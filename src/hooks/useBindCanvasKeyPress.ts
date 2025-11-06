import { useKeyPress } from "ahooks";
import { useDispatch } from "react-redux";
import { ActionCreators as UndoActionCreators } from "redux-undo";
import {
  removeSelectedComponent,
  copySelectedComponent,
  pasteCopiedComponent,
  selectPrevComponent,
  selectedNextComponent,
} from "../store/componentsReducer";

// 只有光标选中中间画布，组件才能用快捷键删除
function isActiveElementValid() {
  const activeElem = document.activeElement;

  // 没有增加 dnd-kit 之前
  // if (activeElem === document.body) return true;

  // 增加 dnd-kit 之后
  if (activeElem === document.body) return true;
  if (activeElem?.matches('div[role="button"]')) return true;

  return false;
}

function useBindCanvasPressKey() {
  const dispatch = useDispatch();

  // 使用常量避免重复创建数组
  const deleteKeys = ["backspace", "delete"];
  const copyKeys = ["ctrl.c", "meta.c"];
  const pasteKeys = ["ctrl.v", "meta.v"];
  const upkeys = ["uparrow"];
  const downkeys = ["downarrow"];
  const undokeys = ["ctrl.z", "meta.z"];
  const redokeys = ["ctrl.shift.z", "meta.shift.z"];

  // 删除
  useKeyPress(deleteKeys, () => {
    if (!isActiveElementValid()) return;
    dispatch(removeSelectedComponent());
  });

  // 复制
  useKeyPress(copyKeys, () => {
    if (!isActiveElementValid()) return;
    dispatch(copySelectedComponent());
  });

  // 粘贴
  useKeyPress(pasteKeys, () => {
    if (!isActiveElementValid()) return;
    dispatch(pasteCopiedComponent());
  });

  // 选中上一个
  useKeyPress(upkeys, () => {
    if (!isActiveElementValid()) return;
    dispatch(selectPrevComponent());
  });

  // 选中下一个
  useKeyPress(downkeys, () => {
    if (!isActiveElementValid()) return;
    dispatch(selectedNextComponent());
  });

  //撤销
  useKeyPress(
    undokeys,
    () => {
      if (!isActiveElementValid()) return;
      dispatch(UndoActionCreators.undo());
    },
    {
      exactMatch: true, // 严格匹配
    }
  );

  //重做
  useKeyPress(
    redokeys,
    () => {
      if (!isActiveElementValid()) return;
      dispatch(UndoActionCreators.redo());
    },
    {
      exactMatch: true, // 严格匹配
    }
  );
}

export default useBindCanvasPressKey;
