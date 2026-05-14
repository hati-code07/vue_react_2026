import React, { useState } from 'react';
import './Appproject.css';

const GoalsApp = () => {
  const [goals, setGoals] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const addGoal = () => {
    if (inputValue.trim() === '') return;
    setGoals([...goals, {
      id: Date.now(),
      text: inputValue,
      achieved: false
    }]);
    setInputValue('');
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const toggleAchieved = (id) => {
    setGoals(goals.map(goal => {
      if (goal.id === id) {
        return { ...goal, achieved: !goal.achieved };
      }
      return goal;
    }));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditValue(text);
  };

  const saveEdit = (id) => {
    if (editValue.trim() === '') return;
    setGoals(goals.map(goal => {
      if (goal.id === id) {
        return { ...goal, text: editValue };
      }
      return goal;
    }));
    setEditingId(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  return (
    <div className="goals-container">
      <h1>🎯 Мои цели</h1>
      
      <div className="add-goal-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addGoal()}
          placeholder="Какую цель вы хотите достичь?"
        />
        <button onClick={addGoal}>➕ Добавить цель</button>
      </div>

      <ul className="goals-list">
        {goals.length === 0 && (
          <li className="empty-message">
            🚀 У вас пока нет целей. Добавьте первую цель и начните свой путь!
          </li>
        )}
        
        {goals.length > 0 && goals.map(goal => (
          <li key={goal.id} className={`goal-item ${goal.achieved ? 'achieved' : ''}`}>
            <input
              type="checkbox"
              checked={goal.achieved}
              onChange={() => toggleAchieved(goal.id)}
            />
            
            {editingId === goal.id ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && saveEdit(goal.id)}
                className="edit-input"
                autoFocus
              />
            ) : (
              <span className="goal-text">{goal.text}</span>
            )}
            
            <div className="goal-actions">
              {editingId === goal.id ? (
                <>
                  <button onClick={() => saveEdit(goal.id)}>💾 Сохранить</button>
                  <button onClick={cancelEdit}>❌ Отмена</button>
                </>
              ) : (
                <>
                  <button onClick={() => startEditing(goal.id, goal.text)}>✏️</button>
                  <button onClick={() => deleteGoal(goal.id)}>🗑️</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

      {goals.length > 0 && (
        <div className="stats">
          <span>📊 Всего целей: {goals.length}</span>
          <span>🏆 Достигнуто: {goals.filter(g => g.achieved).length}</span>
          <span>🎯 В процессе: {goals.filter(g => !g.achieved).length}</span>
        </div>
      )}
    </div>
  );
};

export default GoalsApp;