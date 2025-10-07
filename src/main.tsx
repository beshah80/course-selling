import { CacheProvider } from '@emotion/react'
import { CssBaseline } from '@mui/material'
import React from 'react'
import ReactDOM from 'react-dom/client'
import 'slick-carousel/slick/slick.css'
import App from './App'
import { MUIProvider } from './providers'
import './styles/globals.css'
import './styles/react-slick.css'
import { createEmotionCache } from './utils'

// Client-side cache, shared for the whole session of the user in the browser.
const clientSideEmotionCache = createEmotionCache()

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
)

root.render(
  <React.StrictMode>
    <CacheProvider value={clientSideEmotionCache}>
      <MUIProvider>
        <CssBaseline />
        <App />
      </MUIProvider>
    </CacheProvider>
  </React.StrictMode>
)
