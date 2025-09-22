// store/reducer.ts
export interface Student {
  id: string;
  name: string;
  age: number;
  gender: string;
}

interface Action {
  type: string;
  payload?: any;
}

const initialState: Student[] = [
  { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
  { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nữ" },
  { id: "SV003", name: "Nguyễn Văn C", age: 19, gender: "Nam" },
];

export default function studentReducer(state = initialState, action: Action) {
  switch (action.type) {
    case "ADD_STUDENT":
      return [...state, action.payload];

    case "REMOVE_STUDENT":
      return state.filter((student) => student.id !== action.payload);

    case "UPDATE_STUDENT":
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student
      );

    default:
      return state;
  }
}
