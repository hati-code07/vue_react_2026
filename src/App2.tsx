/////////////////////////////////
//////Уникальные id//////////////////
/////////////////////////////////
/////////////////////////

// Уникальные id

// import React from 'react'
// function App4() {
//   const generateId = () => {
//     return Math.random().toString(36).substring(2, 10);
//   };
//   const id1 = generateId();
//   const id2 = generateId();
//   const id3 = generateId();
//   return <div>
//     <p>ID 1: {id1}</p>
//     <p>ID 2: {id2}</p>
//     <p>ID 3: {id3}</p>
//   </div>;
// }
// export default App4;



// import React from 'react';
// const id = () => Math.random().toString(36).substring(2) + Date.now().toString(36);
// const users = [
//     {id: id(), name: 'Иван Петров', age: 25, email: 'ivan@example.com'},
//     {id: id(), name: 'Мария Сидорова', age: 30, email: 'maria@example.com'},
//     {id: id(), name: 'Алексей Смирнов', age: 28, email: 'alexey@example.com'},
//     {id: id(), name: 'Елена Козлова', age: 35, email: 'elena@example.com'},
//     {id: id(), name: 'Дмитрий Иванов', age: 22, email: 'dmitry@example.com'}
// ];
// function App() {
//     return (
//         <div>
//             <h1>Список пользователей</h1>
//             <ul>
//                 {users.map(user => (
//                     <li key={user.id}>
//                         <strong>{user.name}</strong> - {user.age} лет, {user.email}
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// }
// export default App;



/////////////////////////////////
//////СТЕЙТЫ//////////////////
/////////////////////////////////
/////////////////////////


// Стейты 

// import React, { useState } from 'react';
// function App5() {
//  const [name, setName] = useState('prod');
//  return <div>
//   <span>{name}</span>
//  </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//     const [firstn, setFirstN] = useState('Валерия');
//     const [lastN, setLastN] = useState('Зорина');
//     const [age, setAge] = useState(23);
//     return <div>
//         <span>{firstn}</span> <br></br>
//         <span>{lastN}</span> <br></br>
//         <span>{age}</span>
//     </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//  const [name, setName] = useState('prod');
//  return <div>
//   <span>{name}</span>
//   <button onClick={() => setName('xxxx')}>
//    btn</button> 
//  </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//     const [firstn, setFirstN] = useState('Валерия');
//     const [lastN, setLastN] = useState('Зорина');
//  return <div>
//   <span>{firstn}</span>
//   <button onClick={() => setFirstN('Ариана')}>click</button> <br></br>
//         <span>{lastN}</span>
//   <button onClick={() => setLastN('Романова')}>click</button>
//  </div>;
// }
// export default App5;


// import React, { useState } from 'react';
// function App5() {
//  const [inCart, setInCart] = useState(false); 
 
//  return <div>
//   <span>{inCart ? 'в корзине' : 'не в корзине'}</span> 
//   <button onClick={() => setInCart(!inCart)}>btn</button> 
//  </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//     const [isBanned, setIsBanned] = useState(false); 
//     return <div>
//         <span>{isBanned ? 'Пользователь забанен' : 'Пользователь активен'}</span> 
//         <br />
//         <button onClick={() => setIsBanned(true)}>Забанить</button>
//         <button onClick={() => setIsBanned(false)}>Разбанить</button>
//     </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//     const [isb, setIsBanned] = useState(false); 
//     return <div>
//         <span>{isb ? 'Пользователь забанен' : 'Пользователь активен'}</span> 
//         <br />
//         {isb ? (
//             <button onClick={() => setIsBanned(false)}>Разбанить</button>
//         ) : (
//             <button onClick={() => setIsBanned(true)}>Забанить</button>
//         )}
//     </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//  const [count, setCount] = useState(0); 
//  return <div>
//   <span>{count}</span>
//   <button onClick={() => setCount(count + 1)}>+</button> 
//  </div>;
// }
// export default App5;

// import React, { useState } from 'react';
// function App5() {
//     const [number, setNumber] = useState(0); 
//     return <div>
//         <span>Число: {number}</span>
//         <br />
//         <button onClick={() => setNumber(number + 1)}>+</button> 
//         <button onClick={() => setNumber(number - 1)}>-</button> 
//     </div>;
// }
// export default App5;



/////////////////////////////////
//////ФОРМЫ//////////////////
/////////////////////////////////
/////////////////////////


// Формы

// import React, { useState } from 'react';
// function App6() {
//  const [value, setValue] = useState(''); 
//  return <div>
//   <input value={value} 
//    onChange={event => setValue(event.target.value)} 
//    /> 
//   <p>text: {value}</p>
//  </div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function App6() {
//  const [value1, setValue1] = useState(''); 
//  const [value2, setValue2] = useState(''); 
//  return <div>
//   <input 
//    value={value1} 
//    onChange={event => setValue1(event.target.value)} 
//   /> 
//   <p>Первый текст: {value1}</p>
//   <input 
//    value={value2} 
//    onChange={event => setValue2(event.target.value)} 
//   /> 
//   <p>Второй текст: {value2}</p>
//  </div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function App6() {
//  const [value, setValue] = useState('');
//  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
//   setValue(event.target.value);
//  }
//  return <div>
//   <input value={value} onChange={handleChange} />
//   <p>Количество символов: {value.length}</p>
//  </div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function getBirthYear(age: number): number {
//  const currentYear = new Date().getFullYear();
//  return currentYear - age;
// }
// function App6() {
//  const [value, setValue] = useState<number | string>('');
//  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
//   setValue(event.target.value);
//  }
//  return <div>
//   <input 
//    value={value} 
//    onChange={handleChange} 
//    type="number" 
//    placeholder="Введите возраст"
//   />
//   <p>Год рождения: {value ? getBirthYear(Number(value)) : ''}</p>
//  </div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function App6() {
//  const [value1, setValue1] = useState(0);
//  const [value2, setValue2] = useState(0);
//     const [value3, setValue3] = useState(0);
//     const [value4, setValue4] = useState(0);
//     const [value5, setValue5] = useState(0);
//  function handleChange1(event) {
//   setValue1(+event.target.value);
//  }
//  function handleChange2(event) {
//   setValue2(+event.target.value);
//  }
//     function handleChange3(event) {
//  setValue3(+event.target.value);
//  }
//     function handleChange4(event) {
//  setValue4(+event.target.value);
//  }
//     function handleChange5(event) {
//  setValue5(+event.target.value);
//  }
//  return <div>
//   <input value={value1} onChange={handleChange1} /> <br></br>
//   <input value={value2} onChange={handleChange2} /> <br></br>
//         <input value={value3} onChange={handleChange3} /> <br></br>
//         <input value={value4} onChange={handleChange4} /> <br></br>
//         <input value={value5} onChange={handleChange5} />
//   <p>result: {(value1 + value2 + value3 + value4 + value5) / 5}</p>
//  </div>
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
//  const [checked, setChecked] = useState(true);
//  return <div>
//   <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
//   <p>состояние: {checked ? 'отмечен' : 'не отмечен'}</p>
//  </div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
//  const [checked, setChecked] = useState(true);
//  const [message, setMessage] = useState('');
//  const handleButtonClick = () => {
//   if (checked) {
//    setMessage('Приветствие пользователю!');
//   } else {
//    setMessage('Прощание с пользователем.');
//   }
//  };
//  return <div>
//   <input 
//    type="checkbox" 
//    checked={checked} 
//    onChange={() => setChecked(!checked)} 
//   />
//   <button onClick={handleButtonClick}>Показать сообщение</button>
//   <p>{message}</p>
//  </div>;
// }
// export default App6;





/////////////////////////////////
//////ДАННЫЕ//////////////////
/////////////////////////////////
/////////////////////////


// Данные

// import React, { useState } from 'react';
// function App6() {
//  const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
//  const result = notes.map((note, index) => {
//   return <li key={index}>{note}</li>;
//  });
//  return <div>
//   <ul>
//    {result}
//   </ul>
//  </div>;
// }
// export default App6;

import React, { useState } from 'react';
function App7() {
 const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
 const addNote = () => {
  const newValue = notes.length + 1;
  setNotes([...notes, newValue]);
 };
 const result = notes.map((note, index) => {
  return <li key={index}>{note}</li>;
 });
 return <div>
  <button onClick={addNote}>Добавить элемент</button>
  <ul>
   {result}
  </ul>
 </div>;
}
export default App7;


