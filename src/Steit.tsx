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