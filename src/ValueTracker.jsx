import React, { useState } from 'react';

const ValueTracker = () => {
  const [currentValue, setCurrentValue] = useState("");
  const [previousValue, setPreviousValue] = useState("");

  const handleChange = (e) => {
    // Обновляем текущее значение в реальном времени
    setCurrentValue(e.target.value);
  };

  const handleKeyDown = (e) => { // Сохраняем предыдущее значение при нажатии Enter
  
    if (e.key === 'Enter') { // Проверяем, что нажата клавиша Enter
      setPreviousValue(currentValue); // Сохраняем текущее значение как предыдущее
      setCurrentValue(""); // Очищаем текущее значение для нового ввода
    }
  };

  return (
    <div className="tracker-container">  {/* Основной контейнер для нашего трекера */}
      <h1 className="main-title">Current and Previous Value</h1>
      
      <input 
        className="input-field"  // Поле ввода для текущего значения
        type="text" 
        value={currentValue}
        onChange={handleChange} // Обновляем текущее значение при каждом изменении
        onKeyDown={handleKeyDown}  // Сохраняем предыдущее значение при нажатии Enter
        placeholder="Введите текст и нажмите Enter"
      />

      <div className="display-section">
        <p className="value-text">
          <strong>Current Value:</strong> {currentValue} {/* Показываем текущее значение в реальном времени*/}
        </p>
        <p className="value-text">
          <strong>Previous Value:</strong> {previousValue} {/* Показываем предыдущее значение после нажатия Enter */}
        </p>
      </div>
    </div>
  );
};

export default ValueTracker;