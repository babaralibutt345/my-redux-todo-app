import { createSlice } from "@reduxjs/toolkit"; 
import { useDispatch } from "react-redux";




const initialState = {
    sum: 0,
    operation: '+'
}

const addTwoNumbers = createSlice({
    name: "addTwoNumbers",
    initialState,
    reducers: {
        addnumbers : (state, action) => {
            let a,b;
            a=10, b=20;
            state.sum=a+b;

        }

    }
});

const Addinputs = () => {
    const dispatch = useDispatch();

            dispatch(addTodo(inputValue));
    };

    return (
        <form onSubmit={handleSubmit} className="add-todo-form">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="What needs to be done?"
                className="todo-input"
            />
            <button type="submit" className="add-button">
                Add Todo
            </button>
        </form>
    );
};


export const { addnumbers } = addTwoNumbers.actions;

