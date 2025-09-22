import { createStore } from "redux";
import studentReducer from "./reducer";

const store = createStore(studentReducer);

export default store;
