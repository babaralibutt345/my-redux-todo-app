import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
    selectCurrentFilterCount,
    selectCurrentFilterText,
    selectFilter,
    setFilter,
    clearAll,
    clearActive,
    clearCompleted
 } from './todosSlice';

const Footer = () => {
    const currentCount = useSelector(selectCurrentFilterCount);
    const currentFilterText = useSelector(selectCurrentFilterText);
    const currentFilter = useSelector(selectFilter);
    const dispatch = useDispatch();

    const filters = [
        { key: 'all', label: 'All' },
        { key: 'active', label: 'Active' },
        { key: 'completed', label: 'Completed' }
    ];

    return (
        <footer className="todo-footer">
            {/* Dynamic count text */}
            <span className="items-left">
                {currentCount} {currentFilterText} item{currentCount !== 1 ? 's' : ''} left
            </span>

            <div className="filters">
                {filters.map(({ key, label }) => (
                    <button
                        key={key}
                        className={`filter-btn ${currentFilter === key ? 'active' : ''}`}
                        onClick={() => dispatch(setFilter(key))}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <div className="clear-buttons">
                {/* Clear All Button */}
                <button
                    className="clear-btn"
                    onClick={() => dispatch(clearAll())}
                >
                    Clear All
                </button>

                {/* Clear Active Button */}
                <button
                    className="clear-btn"
                    onClick={() => dispatch(clearActive())}
                >
                    Clear Active
                </button>

                {/* Clear Completed Button */}
                <button
                    className="clear-btn"
                    onClick={() => dispatch(clearCompleted())}
                >
                    Clear Completed
                </button>
            </div>
        </footer>
    );
};

export default Footer;