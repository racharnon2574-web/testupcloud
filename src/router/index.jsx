import { createBrowserRouter, Routes } from "react-router";
import Homepage from "../Page/Homepage";
import Aboutpage from "../Page/aboutpage";
import Productspage from "../Page/productspage";
import Layout from "../components/Layout";
import { fetchProducts } from "../api/Products";
const router = createBrowserRouter([
    {
        path: '/', element: <Layout />, children: [
            { index: 'true', element: <Homepage /> },
            { path: 'about', element: <Aboutpage /> },
            { path: 'products', element: <Productspage />, loader: fetchProducts }
        ]
    },
])

export default router;