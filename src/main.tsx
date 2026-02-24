import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import FilterPage, { loader as filterLoader } from './pages/FilterPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <FilterPage />,
        loader: filterLoader,
    },
]);

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

createRoot(container).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
