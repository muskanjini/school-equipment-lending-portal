import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Poppins', sans-serif;
    background-color: #f4f7fa;
    color: #333;
  }

  h1, h2, h3 {
    color: #1e3a8a;
  }

  button {
    cursor: pointer;
    background-color: #2563eb;
    color: white;
    padding: 10px 14px;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background-color: #1d4ed8;
    }
  }

  input, select {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    width: 100%;
    margin: 8px 0;
  }
`;
