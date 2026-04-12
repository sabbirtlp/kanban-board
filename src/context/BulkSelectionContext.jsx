import { createContext, useContext, useState } from 'react';

const BulkSelectionContext = createContext();

export const useBulkSelection = () => {
  const context = useContext(BulkSelectionContext);
  if (!context) {
    throw new Error('useBulkSelection must be used within a BulkSelectionProvider');
  }
  return context;
};

export const BulkSelectionProvider = ({ children }) => {
  const [selectedTasks, setSelectedTasks] = useState(new Set());
  const [bulkMode, setBulkMode] = useState(false);

  const toggleTaskSelection = (taskId) => {
    setSelectedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const selectAllTasks = (taskIds) => {
    setSelectedTasks(new Set(taskIds));
  };

  const clearSelection = () => {
    setSelectedTasks(new Set());
  };

  const toggleBulkMode = () => {
    setBulkMode(prev => !prev);
    if (bulkMode) {
      clearSelection();
    }
  };

  const deleteSelectedTasks = (dispatch) => {
    selectedTasks.forEach(taskId => {
      dispatch({
        type: 'DELETE_TASK',
        payload: taskId
      });
    });
    clearSelection();
    setBulkMode(false);
  };

  const moveSelectedTasks = (dispatch, newStatus) => {
    selectedTasks.forEach(taskId => {
      dispatch({
        type: 'MOVE_TASK',
        payload: {
          id: taskId,
          status: newStatus
        }
      });
    });
    clearSelection();
  };

  return (
    <BulkSelectionContext.Provider value={{
      selectedTasks,
      bulkMode,
      toggleTaskSelection,
      selectAllTasks,
      clearSelection,
      toggleBulkMode,
      deleteSelectedTasks,
      moveSelectedTasks,
      selectedCount: selectedTasks.size
    }}>
      {children}
    </BulkSelectionContext.Provider>
  );
};
