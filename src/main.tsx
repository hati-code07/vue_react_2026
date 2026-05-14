import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.tsx'
//import App2 from './App2.tsx'
import Appproject from './Appproject.tsx'
// import App1 from './App1.tsx'
// import Steit from '.src/Steit.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App2 />
//   </StrictMode>,
// )
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Appproject />
  </StrictMode>,
)
// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App1 />
//   </StrictMode>,
// )


// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <Steit />
//   </StrictMode>,
// )
