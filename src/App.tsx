import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { ProductProvider } from './app/contexts/ProductContext';
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'products', element: <Products /> },
    ],
  },
]);

export default function App() {
  return (
    <ProductProvider>
      <RouterProvider router={router} />
    </ProductProvider>
  );
}