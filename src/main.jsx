// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Datastate from './context/Datastate.jsx'
import { ClerkProvider } from '@clerk/clerk-react'
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY


createRoot(document.getElementById('root')).render(
  <Datastate>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
    <App />
  </ClerkProvider>
  </Datastate>,
)


// const PUBLISHABLE_KEY = "pk_test_dGhvcm91Z2gtYmFkZ2VyLTQ3LmNsZXJrLmFjY291bnRzLmRldiQ"



// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
//       <App />
//     </ClerkProvider>
//   </StrictMode>,
// )




