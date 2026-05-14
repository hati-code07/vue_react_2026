// import React from 'react'
// function App() {
//  let text;
//  const show = false;
//  if (show) {
//   text = 'text1';
//  } else {
//   text = 'text2';
//  }
//  return <div>
//   {text}
//  </div>;
// }
//  export default App;


// import React from 'react'
// function App1() {
//   const isAdult = true;
//   let text;
//   if (isAdult) {
//     text = <p>Доступ разрешен. Вам есть 18 лет.</p>;
//   } else {
//     text = <p>Доступ запрещен. Вам нет 18 лет.</p>;
//   }
//   return <div>
//     {text}
//   </div>;
// }
// export default App1;


// import React from 'react'
// function App1() {
//   const isAdmin = true;
//   let content;
//   if (isAdmin) {
//     content = (
//       <div>
//         <p>Панель администратора</p>
//         <p>У вас есть доступ к настройкам</p>
//         <p>Вы можете управлять пользователями</p>
//       </div>
//     );
//   } else {
//     content = null; 
//   }
//   return content;
// }
// export default App1;


// import React from 'react'
// function App1() {
//   const age = 17;
//   return <div>
//     {age > 18 ? (
//       <p>Доступ разрешен. Вам больше 18 лет.</p>
//     ) : (
//       <p>Доступ запрещен. Вам меньше 18 лет.</p>
//     )}
//   </div>;
// }
// export default App1;


// import React from 'react'
// function App1() {
//   const isAuth = false;
//   return <div>
//     {!isAuth && <p>Пожалуйста, авторизуйтесь!</p>}
//   </div>;
// }
// export default App1;