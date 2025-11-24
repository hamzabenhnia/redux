// src/components/ListTask.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { filterTasks } from '../redux/actions';

const ListTask = () => {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector(state => state);

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'done':
        return task.isDone;
      case 'notDone':
        return !task.isDone;
      default:
        return true;
    }
  });

  const handleFilterChange = (newFilter) => {
    dispatch(filterTasks(newFilter));
  };

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button 
          onClick={() => handleFilterChange('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          All
        </button>
        <button 
          onClick={() => handleFilterChange('done')}
          className={filter === 'done' ? 'active' : ''}
        >
          Done
        </button>
        <button 
          onClick={() => handleFilterChange('notDone')}
          className={filter === 'notDone' ? 'active' : ''}
        >
          Not Done
        </button>
      </div>

      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks found</p>
        ) : (
          filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>

      <div className="tasks-stats">
        <p>Total: {tasks.length} | Done: {tasks.filter(t => t.isDone).length} | Remaining: {tasks.filter(t => !t.isDone).length}</p>
      </div>
    </div>
  );
};

export default ListTask;