import { configureStore } from "@reduxjs/toolkit";
import undoable, { excludeAction, type StateWithHistory } from "redux-undo";
import userReducer, { type UserStateType } from "./userReducer";
import componentsReducer, {
  type ComponentsStateType,
} from "./componentsReducer/index.ts";
import pageInfoReducer, { type PageInfoType } from "./pageInfoReducer.ts";

export type StateType = {
  user: UserStateType;
  components: StateWithHistory<ComponentsStateType>;
  pageInfo: PageInfoType;
};

export default configureStore({
  reducer: {
    user: userReducer,

    // undo redo 之前
    // components: componentsReducer,
    // undo redo 之后
    components: undoable(componentsReducer, {
      limit: 20, // 限制 undo 20 步
      filter: excludeAction([
        "components/resetComponents",
        "components/changeSelectedId",
        "components/selectPrevComponent",
        "components/selectNextComponent",
      ]),
    }),

    // 页面信息
    pageInfo: pageInfoReducer,
  },
});
