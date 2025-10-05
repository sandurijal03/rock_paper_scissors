import styled, { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
  
  * {
    /* padding: 0;
    margin: 0; */
    box-sizing: border-box;
  }

  #root {
    max-width: 1280px;
    margin: 0 auto;
    padding: 2rem;
    text-align: center;
  }

  body {
    margin: 0;
    display: flex;
    place-items: center;
    min-width: 320px;
    max-height: 100vh;
    height: 100vh;
    background-color: royalblue;
    /* justify-content: center;
    align-items: center; */
  }

`
export default GlobalStyle
