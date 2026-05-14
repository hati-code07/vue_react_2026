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