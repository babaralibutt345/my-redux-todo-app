import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
    return (
        <li className="todo-item">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={onToggle}
                className="todo-checkbox"
            />
            <span
                className={`todo-text ${todo.completed ? 'completed' : ''}`}
                onClick={onToggle}
            >
                {todo.text}
            </span>
            <button onClick={onDelete} className="delete-button">
                ❌
            </button>
        </li>
    );
};

export default TodoItem;