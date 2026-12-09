import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import HomePage from "@/features/home/HomePage";
import ContactPage from "@/features/contact/ContactPage";
import OutletsPage from "@/features/outlets/OutletsPage";
import ManufacturingPage from "@/features/manufacturing/ManufacturingPage";
import OurStoryPage from "@/features/ourStory/OurStoryPage";
import ProductsPage from "@/features/products/ProductsPage";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
      {
        path: "/our-story",
        element: <OurStoryPage />,
      },
      {
        path: "/outlets",
        element: <OutletsPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/manufacturing",
        element: <ManufacturingPage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

export default router;
