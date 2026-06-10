import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import BennySearchPage from "../Pages/BennySearchPage/BennySearchPage";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <BennySearchPage />
      }
    ],
  },
]);

export default router;
