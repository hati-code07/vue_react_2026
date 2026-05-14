// import React from 'react'
// function App() {
//   return <div>
//     HIIIIIIIII
//   </div>;
// }
// export default App;



// import React from 'react'
// function App() {
//   return <div>
//     <p>Первый абзац текста</p>
//     <p>Второй абзац текста</p>
//     <p>Третий абзац текста</p>
//   </div>;
// }
// export default App;



// import React from 'react'
// function App() {
//   return <div>
//     <p className="first-paragraph">Первый абзац текста</p>
//     <p className="second-paragraph">Второй абзац текста</p>
//     <p className="third-paragraph">Третий абзац текста</p>
//   </div>;
// }
// export default App;



// import React from 'react'
// function App() {
//   return <ul>
//     <li>Элемент списка 1</li>
//     <li>Элемент списка 2</li>
//     <li>Элемент списка 3</li>
//     <li>Элемент списка 4</li>
//     <li>Элемент списка 5</li>
//     <li>Элемент списка 6</li>
//     <li>Элемент списка 7</li>
//     <li>Элемент списка 8</li>
//     <li>Элемент списка 9</li>
//     <li>Элемент списка 10</li>
//   </ul>;
// }
// export default App;



// import React from 'react'
// function App() {
//  return (
//   <ul>
//    <li>text1</li>
//    <li>text2</li>
//    <li>text3</li>
//   </ul>
//  );
// }
// export default App;



// import React from 'react'
// function App() {
//   return <div>
//     <ul>
//       <li>text1</li>
//       <li>text2</li>
//       <li>text3</li>
//     </ul>
//     <ul>
//       <li>text1</li>
//       <li>text2</li>
//       <li>text3</li>
//     </ul>
//   </div>;
// }
// export default App;



// import React from 'react'
// function App() {
//   return <input />;
// }
// export default App;



// import React from 'react'
// function App() {
//   return <div>
//     <input />
//     <input />
//     <input />
//   </div>;
// }
// export default App;



// import React from 'react'
// function App() {
//  const str1 = 'text1';
//  const str2 = 'text1';
//  return <div>
//   <p>{str1}</p>
//   <p>{str2}</p>
//  </div>;
// }
// export default App;


// import React from 'react'
// function App() {
//   const name = 'user';
//   const age  = '30';
//   return <div>
//     name: {name} <br>
//  </br>
//     age:  {age}
//   </div>;
// }
// export default App;


// import React from 'react'
// function App() {
//   const arr = [1, 2, 3, 4, 5];
//   return <ul>
//     {arr.map((item, index) => (
//       <li key={index}>{item}</li>
//     ))}
//   </ul>;
// }
// export default App;


// import React from 'react'
// function App() {
//   const obj = {name: 'john', surname: 'smit'};
//   return <p>
//     name:    <span>{obj.name}</span>, <br />
//     surname: <span>{obj.surname}</span>,
//   </p>;
// }
// export default App;


// import React from 'react'
// function App() {
//   const attr = 'block';
//   return <div id={attr}>
//     text
//   </div>;
// }
// export default App;



// import React from 'react'
// function App() {
//   const li1 = <li>text1</li>;
//   const li2 = <li>text2</li>;
//   const li3 = <li>text3</li>;
//   return <ul>
//     {li1}
//     {li2}
//     {li3}
//   </ul>;
// }
// export default App;


// import React from 'react'
// function App() {
//   const items = [
//     <li key={1}>text1</li>,
//     <li key={2}>text2</li>,
//     <li key={3}>text3</li>
//   ];
//   return <ul>
//     {items}
//   </ul>;
// }
// export default App;


// import React from 'react'
// function App() {
//   return <div>
//     <input type="text" placeholder="1" />
//     <br />
//     <input type="text" placeholder="2" />
//     <br />
//     <input type="text" placeholder="3" />
//     <br />
//     <input type="text" placeholder="4" />
//   </div>;
// }
// export default App;





////КОНЦЕПЦИИ/////////////////////////////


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


//////////////////////////////////
/////ЗАДАНИЕ КОНВЕРТЕР СОСТОЯНИЕ ВОДЫ//////
//////////////////////////


// import React, { useState } from 'react';
// import { createRoot } from 'react-dom/client';

// // Типы для пропсов
// interface TempInpProps {
//   temp: number | string;
//   setTemp: (value: number | string) => void;
// }

// interface VerdictProps {
//   temp: number | string;
// }

// // Компонент ввода температуры
// function TempInp({ temp, setTemp }: TempInpProps) {
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setTemp(e.target.value === '' ? '' : Number(e.target.value));
//   };
  
//   return (
//     <div>
//       <input
//         type="number"
//         value={temp}
//         onChange={handleChange}
//         placeholder="Введите температуру"
//         style={{ padding: '8px', fontSize: '16px' }}
//       />
//     </div>
//   );
// }

// // Компонент вердикта
// function Verdict({ temp }: VerdictProps) {
//   let message: string;
  
//   if (temp === '' || typeof temp === 'string') {
//     message = "Введите температуру";
//   } else {
//     if (temp <= 0) {
//       message = "❄️ Вода твердая (лед)";
//     } else if (temp >= 100) {
//       message = "💨 Вода газообразная (пар)";
//     } else {
//       message = "💧 Вода жидкая";
//     }
//   }
  
//   return (
//     <div style={{ margin: '20px 0', fontSize: '20px', fontWeight: 'bold' }}>
//       {message}
//     </div>
//   );
// }

// // Компонент-контейнер
// function Calculator() {
//   const [temp, setTemp] = useState<number | string>(20);
  
//   return (
//     <div style={{ padding: '20px', textAlign: 'center' }}>
//       <h1>Калькулятор температуры воды</h1>
//       <Verdict temp={temp} />
//       <TempInp temp={temp} setTemp={setTemp} />
//       <p>Текущая температура: {temp}°C</p>
//     </div>
//   );
// }

// // Экспорт компонента по умолчанию
// export default Calculator;

/////////////////////////////////
//////1.КОНВЕРТЕР ВАЛЮТ//////////////////
/////////////////////////////////
/////////////////////////


// import React, { useState } from 'react';

// interface CurrencyInputProps {
//   currency: string;
//   value: string;
//   onValueChange: (value: string) => void;
// }

// function CurrencyInput({ currency, value, onValueChange }: CurrencyInputProps) {
//   return (
//     <div style={{ marginBottom: '15px' }}>
//       <label style={{ marginRight: '10px', fontWeight: 'bold' }}>
//         {currency}:
//       </label>
//       <input
//         type="number"
//         value={value}
//         onChange={(e) => onValueChange(e.target.value)}
//         placeholder={`Введите сумму в ${currency}`}
//         style={{ padding: '8px', fontSize: '16px', width: '200px' }}
//       />
//     </div>
//   );
// }

// function CurrencyConverter() {
//   const [amountUSD, setAmountUSD] = useState<string>('');
//   const [amountEUR, setAmountEUR] = useState<string>('');

//   const handleUSDChange = (value: string) => {
//     setAmountUSD(value);
//     if (value === '') {
//       setAmountEUR('');
//     } else {
//       const usd = parseFloat(value);
//       if (!isNaN(usd)) {
//         setAmountEUR((usd * 0.92).toFixed(2));
//       } else {
//         setAmountEUR('');
//       }
//     }
//   };

//   const handleEURChange = (value: string) => {
//     setAmountEUR(value);
//     if (value === '') {
//       setAmountUSD('');
//     } else {
//       const eur = parseFloat(value);
//       if (!isNaN(eur)) {
//         setAmountUSD((eur / 0.92).toFixed(2));
//       } else {
//         setAmountUSD('');
//       }
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
//       <h2 style={{ textAlign: 'center' }}>💱 Конвертер валют</h2>
//       <CurrencyInput
//         currency="USD"
//         value={amountUSD}
//         onValueChange={handleUSDChange}
//       />
//       <CurrencyInput
//         currency="EUR"
//         value={amountEUR}
//         onValueChange={handleEURChange}
//       />
//       <div style={{ marginTop: '15px', fontSize: '14px', color: '#666', textAlign: 'center' }}>
//         Курс: 1 USD = 0.92 EUR
//       </div>
//     </div>
//   );
// }

// // ✅ Экспорт для задания 1
// export default CurrencyConverter;





/////////////////////////////////
//////2.ВЫБОР РАЗМЕРА ПИЦЦЫ//////////////////
/////////////////////////////////
/////////////////////////



// import React, { useState } from 'react';

// interface PizzaSize {
//   name: string;
//   price: number;
// }

// interface SizeSelectorProps {
//   sizes: PizzaSize[];
//   selectedSize: string;
//   onSizeChange: (sizeName: string) => void;
// }

// interface QuantitySelectorProps {
//   quantity: number;
//   onQuantityChange: (quantity: number) => void;
// }

// interface TotalPriceProps {
//   price: number;
//   quantity: number;
// }

// function SizeSelector({ sizes, selectedSize, onSizeChange }: SizeSelectorProps) {
//   return (
//     <div style={{ marginBottom: '20px' }}>
//       <h3>Выберите размер:</h3>
//       <div style={{ display: 'flex', gap: '10px' }}>
//         {sizes.map((size) => (
//           <button
//             key={size.name}
//             onClick={() => onSizeChange(size.name)}
//             style={{
//               padding: '10px 20px',
//               backgroundColor: selectedSize === size.name ? '#ff6b6b' : '#f0f0f0',
//               color: selectedSize === size.name ? 'white' : '#333',
//               border: 'none',
//               borderRadius: '5px',
//               cursor: 'pointer',
//               transition: 'all 0.3s'
//             }}
//           >
//             {size.name} - {size.price}₽
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// function QuantitySelector({ quantity, onQuantityChange }: QuantitySelectorProps) {
//   const handleDecrement = () => {
//     if (quantity > 1) {
//       onQuantityChange(quantity - 1);
//     }
//   };

//   const handleIncrement = () => {
//     onQuantityChange(quantity + 1);
//   };

//   return (
//     <div style={{ marginBottom: '20px' }}>
//       <h3>Количество:</h3>
//       <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//         <button
//           onClick={handleDecrement}
//           style={{ padding: '5px 15px', fontSize: '18px', cursor: 'pointer' }}
//         >
//           -
//         </button>
//         <span style={{ fontSize: '18px', minWidth: '40px', textAlign: 'center' }}>
//           {quantity}
//         </span>
//         <button
//           onClick={handleIncrement}
//           style={{ padding: '5px 15px', fontSize: '18px', cursor: 'pointer' }}
//         >
//           +
//         </button>
//       </div>
//     </div>
//   );
// }

// function TotalPrice({ price, quantity }: TotalPriceProps) {
//   const total = price * quantity;
  
//   return (
//     <div style={{
//       marginTop: '20px',
//       padding: '15px',
//       backgroundColor: '#4caf50',
//       color: 'white',
//       borderRadius: '5px',
//       textAlign: 'center'
//     }}>
//       <h3 style={{ margin: 0 }}>Общая стоимость: {total}₽</h3>
//       <p style={{ margin: '5px 0 0', fontSize: '14px' }}>
//         {price}₽ × {quantity} = {total}₽
//       </p>
//     </div>
//   );
// }

// function PizzaOrder() {
//   const sizes: PizzaSize[] = [
//     { name: 'Маленькая', price: 500 },
//     { name: 'Средняя', price: 700 },
//     { name: 'Большая', price: 900 }
//   ];
  
//   const [selectedSize, setSelectedSize] = useState<string>(sizes[0].name);
//   const [quantity, setQuantity] = useState<number>(1);
  
//   const currentPrice = sizes.find(s => s.name === selectedSize)?.price || 0;
  
//   return (
//     <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
//       <h1 style={{ textAlign: 'center' }}>🍕 Заказ пиццы</h1>
//       <SizeSelector
//         sizes={sizes}
//         selectedSize={selectedSize}
//         onSizeChange={setSelectedSize}
//       />
//       <QuantitySelector
//         quantity={quantity}
//         onQuantityChange={setQuantity}
//       />
//       <TotalPrice price={currentPrice} quantity={quantity} />
//     </div>
//   );
// }

// // ✅ Экспорт для задания 2
// export default PizzaOrder;





/////////////////////////////////
//////3.Регистрационная форма//////////////////
/////////////////////////////////
/////////////////////////


// import React, { useState } from 'react';

// interface InputFieldProps {
//   label: string;
//   type: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   error?: string;
// }

// interface PasswordStrengthProps {
//   password: string;
//   confirmPassword: string;
// }

// interface PasswordRequirements {
//   minLength: boolean;
//   hasNumber: boolean;
//   passwordsMatch: boolean;
// }

// function InputField({ label, type, value, onChange, placeholder, error }: InputFieldProps) {
//   return (
//     <div style={{ marginBottom: '15px' }}>
//       <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
//         {label}:
//       </label>
//       <input
//         type={type}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         style={{
//           width: '100%',
//           padding: '10px',
//           fontSize: '16px',
//           border: error ? '2px solid red' : '1px solid #ddd',
//           borderRadius: '5px',
//           boxSizing: 'border-box'
//         }}
//       />
//       {error && <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{error}</div>}
//     </div>
//   );
// }

// function PasswordStrength({ password, confirmPassword }: PasswordStrengthProps) {
//   const requirements: PasswordRequirements = {
//     minLength: password.length >= 6,
//     hasNumber: /\d/.test(password),
//     passwordsMatch: password === confirmPassword && password !== ''
//   };
  
//   const allValid = requirements.minLength && requirements.hasNumber && requirements.passwordsMatch;
  
//   return (
//     <div style={{
//       padding: '15px',
//       backgroundColor: '#f5f5f5',
//       borderRadius: '5px',
//       marginBottom: '20px'
//     }}>
//       <h3 style={{ margin: '0 0 10px 0' }}>🔒 Проверка пароля:</h3>
//       <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
//         <li style={{ color: requirements.minLength ? '#4caf50' : '#f44336', marginBottom: '5px' }}>
//           {requirements.minLength ? '✅' : '❌'} Минимум 6 символов
//         </li>
//         <li style={{ color: requirements.hasNumber ? '#4caf50' : '#f44336', marginBottom: '5px' }}>
//           {requirements.hasNumber ? '✅' : '❌'} Содержит цифру
//         </li>
//         <li style={{ color: requirements.passwordsMatch ? '#4caf50' : '#f44336' }}>
//           {requirements.passwordsMatch ? '✅' : '❌'} Пароли совпадают
//         </li>
//       </ul>
//       {allValid && password !== '' && (
//         <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#4caf50', color: 'white', borderRadius: '5px' }}>
//           ✓ Пароль надежный!
//         </div>
//       )}
//     </div>
//   );
// }

// function SubmitButton({ isValid, onSubmit }: { isValid: boolean; onSubmit: () => void }) {
//   return (
//     <button
//       onClick={onSubmit}
//       disabled={!isValid}
//       style={{
//         width: '100%',
//         padding: '12px',
//         backgroundColor: isValid ? '#4caf50' : '#ccc',
//         color: 'white',
//         border: 'none',
//         borderRadius: '5px',
//         fontSize: '16px',
//         cursor: isValid ? 'pointer' : 'not-allowed',
//         transition: 'all 0.3s'
//       }}
//     >
//       Зарегистрироваться
//     </button>
//   );
// }

// function RegistrationForm() {
//   const [email, setEmail] = useState<string>('');
//   const [password, setPassword] = useState<string>('');
//   const [confirmPassword, setConfirmPassword] = useState<string>('');
//   const [showSuccess, setShowSuccess] = useState<boolean>(false);
  
//   const isEmailValid = email.includes('@') && email.includes('.') && email !== '';
//   const isPasswordValid = password.length >= 6 && /\d/.test(password) && password === confirmPassword;
//   const isFormValid = isEmailValid && isPasswordValid;
  
//   const handleSubmit = () => {
//     if (isFormValid) {
//       setShowSuccess(true);
//       setTimeout(() => setShowSuccess(false), 3000);
//     }
//   };
  
//   return (
//     <div style={{ maxWidth: '450px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
//       <h1 style={{ textAlign: 'center' }}>📝 Регистрация</h1>
      
//       <InputField
//         label="Email"
//         type="email"
//         value={email}
//         onChange={setEmail}
//         placeholder="example@mail.com"
//         error={email !== '' && !isEmailValid ? 'Введите корректный email' : undefined}
//       />
      
//       <InputField
//         label="Пароль"
//         type="password"
//         value={password}
//         onChange={setPassword}
//         placeholder="Минимум 6 символов"
//       />
      
//       <InputField
//         label="Подтверждение пароля"
//         type="password"
//         value={confirmPassword}
//         onChange={setConfirmPassword}
//         placeholder="Введите пароль еще раз"
//         error={confirmPassword !== '' && password !== confirmPassword ? 'Пароли не совпадают' : undefined}
//       />
      
//       <PasswordStrength password={password} confirmPassword={confirmPassword} />
      
//       <SubmitButton isValid={isFormValid} onSubmit={handleSubmit} />
      
//       {showSuccess && (
//         <div style={{
//           marginTop: '15px',
//           padding: '10px',
//           backgroundColor: '#4caf50',
//           color: 'white',
//           borderRadius: '5px',
//           textAlign: 'center'
//         }}>
//           🎉 Регистрация успешна! 🎉
//         </div>
//       )}
//     </div>
//   );
// }

// // ✅ Экспорт для задания 3
// export default RegistrationForm;




/////////////////////////////////
//////ОДИН ИСТОЧНИК ИСТИНЫ//////////////////
/////////////////////////////////
/////////////////////////

// App.tsx - Конвертер температур
// import React, { useState } from 'react';

// interface TemperatureInputProps {
//   scale: 'C' | 'F';
//   temperature: string;
//   onTemperatureChange: (value: string) => void;
// }

// // Компонент для ввода температуры
// function TemperatureInput({ scale, temperature, onTemperatureChange }: TemperatureInputProps) {
//   const scaleName = scale === 'C' ? 'Цельсий (°C)' : 'Фаренгейт (°F)';
  
//   return (
//     <div style={{ marginBottom: '20px' }}>
//       <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
//         {scaleName}:
//       </label>
//       <input
//         type="number"
//         value={temperature}
//         onChange={(e) => onTemperatureChange(e.target.value)}
//         placeholder={`Введите температуру в ${scaleName}`}
//         style={{
//           padding: '10px',
//           fontSize: '16px',
//           width: '100%',
//           boxSizing: 'border-box',
//           border: '2px solid #4CAF50',
//           borderRadius: '5px'
//         }}
//       />
//     </div>
//   );
// }

// // Функции конвертации
// function toCelsius(fahrenheit: number): number {
//   return (fahrenheit - 32) * 5 / 9;
// }

// function toFahrenheit(celsius: number): number {
//   return (celsius * 9 / 5) + 32;
// }

// // Функция для конвертации температуры
// function convertTemperature(temperature: string, convert: (num: number) => number): string {
//   if (temperature === '') return '';
  
//   const numValue = parseFloat(temperature);
//   if (isNaN(numValue)) return '';
  
//   const converted = convert(numValue);
//   return Math.round(converted * 10) / 10 + '';
// }

// // Главный компонент-контейнер (один источник истины)
// function TemperatureConverter() {
//   // ЕДИНСТВЕННЫЙ источник истины - храним температуру в Цельсиях
//   const [celsius, setCelsius] = useState<string>('');
  
//   // Вычисляем Фаренгейт на основе Цельсия (НЕ храним в стейте!)
//   const fahrenheit = celsius === '' ? '' : convertTemperature(celsius, toFahrenheit);
  
//   const handleCelsiusChange = (value: string) => {
//     setCelsius(value);
//   };
  
//   const handleFahrenheitChange = (value: string) => {
//     if (value === '') {
//       setCelsius('');
//     } else {
//       const numValue = parseFloat(value);
//       if (!isNaN(numValue)) {
//         const celsiusValue = convertTemperature(value, toCelsius);
//         setCelsius(celsiusValue);
//       } else {
//         setCelsius('');
//       }
//     }
//   };
  
//   return (
//     <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
//       <h1 style={{ textAlign: 'center' }}>🌡️ Конвертер температур</h1>
//       <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
//         Единый источник истины: <strong>°C</strong>
//       </p>
      
//       <TemperatureInput
//         scale="C"
//         temperature={celsius}
//         onTemperatureChange={handleCelsiusChange}
//       />
      
//       <TemperatureInput
//         scale="F"
//         temperature={fahrenheit}
//         onTemperatureChange={handleFahrenheitChange}
//       />
      
//       <div style={{
//         marginTop: '20px',
//         padding: '10px',
//         backgroundColor: '#e8f5e9',
//         borderRadius: '5px',
//         fontSize: '14px',
//         textAlign: 'center'
//       }}>
//         💡 <strong>Принцип:</strong> Только один источник истины (°C)<br />
//         °F вычисляется автоматически, а не хранится в стейте
//       </div>
//     </div>
//   );
// }

// // ✅ Экспорт для задания 1
// export default TemperatureConverter;



/////////////////////////////////
//////ИСПРАВЛЕНИЕ ОШИБОК//////////////////
/////////////////////////////////
/////////////////////////

// import React, { useState } from 'react';
// import { createRoot } from 'react-dom/client';

// // Функция вычисления суммы (можно упростить)
// function getSum(arr: number[]): number {
//   return arr.reduce((sum, num) => sum + num, 0);
// }

// function Calculator() {
//   const [value, setValue] = useState<string>('');
//   const [nums, setNums] = useState<number[]>([1, 2, 3]);
  
//   // ✅ Сумма ВЫЧИСЛЯЕТСЯ, а не хранится в стейте
//   const sum = getSum(nums);
  
//   function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
//     setValue(event.target.value);
//   }
  
//   function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
//     const inputValue = event.target.value;
    
//     // Валидация: проверяем, что введено число
//     if (inputValue !== '') {
//       const num = Number(inputValue);
      
//       if (!isNaN(num)) {
//         // Добавляем число в массив
//         setNums([...nums, num]);
//         // Очищаем поле ввода
//         setValue('');
//       } else {
//         alert('Пожалуйста, введите корректное число');
//         setValue('');
//       }
//     }
//   }
  
//   return (
//     <div style={{ padding: '20px', textAlign: 'center' }}>
//       <h2>Калькулятор суммы элементов массива</h2>
//       <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
//         Сумма: {sum}
//       </p>
//       <p>Текущий массив: [{nums.join(', ')}]</p>
//       <input
//         value={value}
//         onChange={handleChange}
//         onBlur={handleBlur}
//         placeholder="Введите число и нажмите Tab"
//         type="number"
//         style={{ padding: '8px', fontSize: '16px' }}
//       />
//     </div>
//   );
// }

// // ✅ Экспорт компонента
// export default Calculator;

// // Рендеринг
// const root = createRoot(document.getElementById('root')!);
// root.render(<Calculator />);




/////////////////////////////////
//////ИСПРАВЛЕНИЕ ОШИБОК//////////////////
/////////////////////////////////
/////////////////////////

// import React, { useState } from 'react';
// import { createRoot } from 'react-dom/client';

// function App() {
//   const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
//   const [editIndex, setEditIndex] = useState(null);
//   const [editValue, setEditValue] = useState('');

//   const startEdit = (index) => {
//     setEditIndex(index);
//     setEditValue(String(notes[index]));
//   };

//   const saveEdit = () => {
//     const newNotes = [...notes];
//     newNotes[editIndex] = Number(editValue);
//     setNotes(newNotes);
//     setEditIndex(null);
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>📝 Редактирование</h2>
      
//       {notes.map((note, index) => (
//         <div key={index}>
//           {editIndex === index ? (
//             <input
//               value={editValue}
//               onChange={(e) => setEditValue(e.target.value)}
//               onBlur={saveEdit}
//               onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
//               autoFocus
//             />
//           ) : (
//             <p onClick={() => startEdit(index)} style={{ cursor: 'pointer' }}>
//               {note} ✏️
//             </p>
//           )}
//         </div>
//       ))}
      
//       <p>Массив: [{notes.join(', ')}]</p>
//     </div>
//   );
// }

// // ✅ Экспорт по умолчанию
// export default App;

// // Рендеринг (обычно выносится в index.tsx)
// const root = createRoot(document.getElementById('root')!);
// root.render(<App />);