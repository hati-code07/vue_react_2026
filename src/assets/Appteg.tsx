// import React from 'react'
// function App3() {
//   const arr = [
//     <li key={1}>1</li>,
//     <li key={2}>2</li>,
//     <li key={3}>3</li>,
//     <li key={4}>4</li>,
//     <li key={5}>5</li>,
//   ];
//   return <ul>
//     {arr}
//   </ul>;
// }
// export default App3;


// import React from 'react'
// function App3() {
//   const arr = [];
//   for (let i = 1; i <= 5; i++) {
//     arr.push(<li key={i}>{i}</li>);
//   }
//   return <ul>
//     {arr}
//   </ul>;
// }
// export default App3;


// import React from 'react'
// function App3() {
//   const arr = ['a', 'b', 'c', 'd', 'e'];
//   const res = arr.map(function(item, index) {
//     return <li key={index}>{item}</li>;
//   });
//   return <ul>
//     {res}
//   </ul>;
// }
// export default App3;


// import React from 'react'
// function App3() {
//   const users = [
//     {name: 'user1', surn: 'surn1', age: 30},
//     {name: 'user2', surn: 'surn2', age: 31},
//     {name: 'user3', surn: 'surn3', age: 32},
//   ];
//   return <ul>
//     {users.map((user, index) => (
//       <li key={index}>
//         {user.name} {user.surn}, {user.age} лет
//       </li>
//     ))}
//   </ul>;
// }
// export default App3;

// import React from 'react'
// function App3() {
//   const users = [
//     {id: 1, name: 'user1', surn: 'surn1', age: 30},
//     {id: 2, name: 'user2', surn: 'surn2', age: 31},
//     {id: 3, name: 'user3', surn: 'surn3', age: 32},
//   ];
//   return <ul>
//     {users.map((user) => (
//       <li key={user.id}>
//         {user.name} {user.surn}, {user.age} лет
//       </li>
//     ))}
//   </ul>;
// }
// export default App3;


// import React from 'react'
// function App3() {
//   const users = [
//     {id: 1, name: 'user1', surn: 'surn1', age: 30},
//     {id: 2, name: 'user2', surn: 'surn2', age: 31},
//     {id: 3, name: 'user3', surn: 'surn3', age: 32},
//   ];
//   return (
//     <table border={1} cellPadding="8" cellSpacing="0">
//       <thead>
//         <tr>
//           <th>ID</th>
//           <th>Имя</th>
//           <th>Фамилия</th>
//           <th>Возраст</th>
//         </tr>
//       </thead>
//       <tbody>
//         {users.map((user) => (
//           <tr key={user.id}>
//             <td>{user.id}</td>
//             <td>{user.name}</td>
//             <td>{user.surn}</td>
//             <td>{user.age}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }
// export default App3;