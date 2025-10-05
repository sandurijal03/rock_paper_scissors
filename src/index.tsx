import * as React from 'react'
import { createRoot } from 'react-dom/client'

import Main from './Main'
import GlobalStyle from './GlobalStyle'
import OptionsProvider from './context/optionsContext'

createRoot(document.querySelector('#root')!).render(
  <React.StrictMode>
    <GlobalStyle />
    <OptionsProvider>
      <Main />
    </OptionsProvider>
  </React.StrictMode>,
)
