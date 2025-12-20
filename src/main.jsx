import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
<<<<<<< HEAD
import { GoogleOAuthProvider } from '@react-oauth/google';
=======
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
<<<<<<< HEAD
    <GoogleOAuthProvider clientId="YOUR_ACTUAL_GOOGLE_CLIENT_ID">
      <App />
    </GoogleOAuthProvider>
=======
    <App />
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b
  </StrictMode>,
)
