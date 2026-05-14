// import React from 'react';
// import { createRoot } from 'react-dom/client';

// // Определение типов пропсов
// interface TestProps {
//   data: string;
//   isEdit: boolean;
// }

// function Test({ data, isEdit }: TestProps) {
//   let elem: React.ReactNode;
  
//   if (isEdit) {
//     elem = <input value={data} readOnly />;
//   } else {
//     elem = <span>{data}</span>;
//   }
  
//   return <div>{elem}</div>;
// }

// function App() {
//   return (
//     <div>
//       <Test data="Привет мир" isEdit={false} />
//       <Test data="Режим редактирования" isEdit={true} />
//     </div>
//   );
// }

// createRoot(document.getElementById('root')!).render(<App />);

import React from 'react';
import { createRoot } from 'react-dom/client';

// Типы для пропсов
interface TempInpProps {
  temp: number | string;
  setTemp: (value: number | string) => void;
}

interface VerdictProps {
  temp: number | string;
}

// Компонент для ввода температуры
function TempInp({ temp, setTemp }: TempInpProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTemp(value === '' ? '' : Number(value));
  };
  
  return (
    <div style={{ marginBottom: '20px' }}>
      <label style={{ fontSize: '18px', marginRight: '10px' }}>
        Температура (°C):
      </label>
      <input
        type="number"
        value={temp}
        onChange={handleChange}
        style={{
          padding: '8px',
          fontSize: '16px',
          border: '2px solid #4CAF50',
          borderRadius: '4px',
          width: '150px'
        }}
        placeholder="Введите температуру"
      />
    </div>
  );
}

// Компонент для отображения вердикта
function Verdict({ temp }: VerdictProps) {
  const getVerdict = (): { text: string; color: string; emoji: string } => {
    const numTemp = typeof temp === 'string' ? parseFloat(temp) : temp;
    
    if (isNaN(numTemp)) {
      return { text: 'Введите температуру', color: '#999', emoji: '❓' };
    }
    
    if (numTemp <= 0) {
      if (numTemp === 0) return { text: 'На границе: лед и вода', color: '#2196F3', emoji: '🧊💧' };
      return { text: 'Твердая (лед)', color: '#2196F3', emoji: '❄️' };
    } else if (numTemp >= 100) {
      if (numTemp === 100) return { text: 'На границе: вода и пар', color: '#F44336', emoji: '💧💨' };
      return { text: 'Газообразная (пар)', color: '#F44336', emoji: '💨' };
    } else {
      if (numTemp >= 30) return { text: 'Жидкая (теплая)', color: '#FF9800', emoji: '🔥' };
      return { text: 'Жидкая', color: '#4CAF50', emoji: '💧' };
    }
  };
  
  const { text, color, emoji } = getVerdict();
  
  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      marginBottom: '20px',
      borderLeft: `4px solid ${color}`,
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '48px', marginBottom: '10px' }}>{emoji}</div>
      <div>
        <strong style={{ fontSize: '18px' }}>Состояние воды:</strong>
        <span style={{ 
          fontSize: '20px', 
          fontWeight: 'bold', 
          marginLeft: '10px',
          color: color
        }}>
          {text}
        </span>
      </div>
    </div>
  );
}

// Компонент-контейнер
function Calculator() {
  const [temp, setTemp] = useState<number | string>(20);
  
  return (
    <div style={{
      maxWidth: '550px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: 'white',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        color: '#2c3e50',
        marginBottom: '30px',
        fontSize: '28px'
      }}>
        🌊 Калькулятор состояния воды
      </h1>
      
      <Verdict temp={temp} />
      <TempInp temp={temp} setTemp={setTemp} />
      
      <div style={{
        marginTop: '25px',
        padding: '12px',
        backgroundColor: '#e8f4f8',
        borderRadius: '8px',
        textAlign: 'center',
        fontSize: '14px',
        color: '#2c3e50'
      }}>
        💡 <strong>Информация:</strong> При 0°C вода замерзает, при 100°C - кипит
      </div>
    </div>
  );
}

// Главный компонент
function App() {
  return <Calculator />;
}

// Рендеринг
const root = createRoot(document.getElementById('root')!);
root.render(<App />);