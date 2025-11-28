import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store.js'

// STEP 3: React app shuru karna
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* STEP 4: Pure app ko Redux store provide karna */}
    <Provider store={store}>
        <App />
    </Provider>
  </StrictMode>,
)