import { RouterProvider } from "react-router-dom";
import { router } from "./routes";

/**
 * App
 * - Root router provider for BakeryBulochka
 */
export default function App() {
  return <RouterProvider router={router} />;
}
