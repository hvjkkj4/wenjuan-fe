import type { ComponentInfoType, ComponentsStateType } from ".";
/**
 * 删除一个组件后，下一个选中的 id
 * @param fe_id 当前选中的 id
 * @param visibleComponentList 组件列表
 */

export function getNextSelectedId(
  fe_id: string,
  componentList: ComponentInfoType[]
) {
  const visibleComponentList = componentList.filter((c) => !c.isHidden);
  // 找到删除的 fe_id
  const index = visibleComponentList.findIndex((c) => c.fe_id === fe_id);
  if (index < 0) return "";

  // 重新计算 selectedId
  let newSelectedId = "";
  const length = visibleComponentList.length;

  if (length <= 1) {
    // 组件长度为1，删了就没了
    return;
  } else {
    // 组件长度至少两个
    if (index + 1 === length) {
      // 删的是最后一个，就选中上一个
      newSelectedId = visibleComponentList[index - 1].fe_id;
    } else {
      // 删除的不是最后一个，选中下一个
      newSelectedId = visibleComponentList[index + 1].fe_id;
    }
  }

  return newSelectedId;
}

/**
 *
 * @param draft
 * @param newComponent
 */
export function insertNewComponent(
  draft: ComponentsStateType,
  newComponent: ComponentInfoType
) {
  const { selectedId, componentList } = draft;
  const index = componentList.findIndex((c) => c.fe_id === selectedId);

  if (index < 0) {
    // 没有选中任何组件，放在最后一个
    draft.componentList.push(newComponent);
  } else {
    // 选中了组件，放在组件后面一个
    draft.componentList.splice(index + 1, 0, newComponent);
  }
}
