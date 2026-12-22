import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "../pages/main/MainPage.tsx";
import LendingPage from "../pages/lending/LendingPage.tsx";
import PortalPage from "../pages/portal/PortalPage.tsx";
import ShopPage from "../pages/shop/ShopPage.tsx";

const router = createBrowserRouter([
  { path: "/", element: <MainPage /> },
  { path: "/lending", element: <LendingPage /> },
  { path: "/portal", element: <PortalPage /> },
  { path: "/shop", element: <ShopPage /> },
])

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
)
