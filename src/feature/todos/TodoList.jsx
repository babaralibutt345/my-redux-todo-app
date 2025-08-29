import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredTodos, toggleTodo, deleteTodo } from './todosSlice';
import TodoItem from './TodoItem';

const TodoList = () => {
    const todos = useSelector(selectFilteredTodos);
    const dispatch = useDispatch();

    if (todos.length === 0) {
        return <div className="empty-state">No todos yet! Add one above.</div>;
    }

    return (
        <ul className="todo-list">
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={() => dispatch(toggleTodo(todo.id))}
                    onDelete={() => dispatch(deleteTodo(todo.id))}
                />
            ))}
        </ul>
    );
};

export default TodoList;