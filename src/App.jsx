import React from "react";
import Login from "./Components/Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./Page/HomePage";
import AddExpensePage from "./Page/AddExpensePage";
import ReadMorePage from "./Page/ReadMorePage";
import Auth from "./Auth/Auth";
import DonutChart from "./Components/DonutChart";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Auth>
          {" "}
          <HomePage />
        </Auth>
      ),
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/addExpense",
      element: (
        <Auth>
          <AddExpensePage />
        </Auth>
      ),
    },
    { path: "readMore/:id", element: <ReadMorePage /> },
    { path: "/chart", element: <DonutChart /> },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
