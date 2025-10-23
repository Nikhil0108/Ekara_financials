// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './assets/styles/tailwind.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import 'lucide-react';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);


// // frontend/src/main.jsx
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './assets/styles/tailwind.css';
// import 'lucide-react';

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <h1 style={{ textAlign: 'center', marginTop: '100px' }}>
//       🎯 Reaching Root!
//     </h1>
//   </React.StrictMode>
// );