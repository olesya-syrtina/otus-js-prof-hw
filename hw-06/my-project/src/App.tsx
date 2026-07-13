import React from "react";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { store } from "./store";
import { Suspense } from "react";
import LoadingFallback  from "./components/LoadingFallback";
import { router } from "./router";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Suspense fallback={<LoadingFallback />}>
              <RouterProvider router={ router } />
      </Suspense>
    </Provider>
  );
};

export default App;
