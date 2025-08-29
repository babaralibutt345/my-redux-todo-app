import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  filter: "all", // 'all', 'active', 'completed'
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now(),
        text: action.payload,
        completed: false,
      };
      state.items.push(newTodo);
    },

    


    toggleTodo: (state, action) => {
      const todo = state.items.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },


    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },


    setFilter: (state, action) => {
      state.filter = action.payload;
    },


    // Clear All
    clearAll: (state) => {
      state.items = [];
    },
    // Clear Active
    clearActive: (state) => {
      state.items = state.items.filter((todo) => todo.completed);
    },
    // 
    clearCompleted: (state) => {
      state.items = state.items.filter((todo) => !todo.completed);
    },
  },
});

export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  setFilter,
  clearAll,
  clearActive,
  clearCompleted,
} = todosSlice.actions;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectFilter = (state) => state.todos.filter;

// Filtered todos selector
export const selectFilteredTodos = (state) => {
  const todos = selectAllTodos(state);
  const filter = selectFilter(state);

  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
};

// Active todos count selector
export const selectActiveTodosCount = (state) =>
  state.todos.items.filter((todo) => !todo.completed).length;

// Completed todos count selector
export const selectCompletedTodosCount = (state) =>
  state.todos.items.filter((todo) => todo.completed).length;

// Current filter ke hisaab se items count
export const selectCurrentFilterCount = (state) => {
  const filter = selectFilter(state);
  const todos = selectAllTodos(state);

  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed).length;
    case "completed":
      return todos.filter((todo) => todo.completed).length;
    default:
      return todos.length;
  }
};

// Current filter ka text
export const selectCurrentFilterText = (state) => {
  const filter = selectFilter(state);

  switch (filter) {
    case "active":
      return "active";
    case "completed":
      return "completed";
    default:
      return "all";
  }
};

export default todosSlice.reducer;
