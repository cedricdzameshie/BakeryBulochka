import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div className="p-8">
        <div className="bg-bb-cream text-bb-cocoa p-6 rounded-xl border border-bb-border">
          Theme test
        </div>
      </div>
    ),
  },
]);
