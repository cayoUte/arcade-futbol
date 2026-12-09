
import { Suspense, useEffect, useState } from "react";
import { getPost, type Post } from "./api/posts";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ROUTE_CONFIG } from "./config/routes";


function App() {
  

  const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen">Cargando módulo…</div>
);

const router = createBrowserRouter(
  ROUTE_CONFIG.map((route) => {
    const Page = (
      <Suspense fallback={<LoadingFallback />}>
        <route.Component />   {/* member expression: válido en JSX */}
      </Suspense>
    );

    return {
      path: route.path,
      element: route.isProtected
       ? null // ? <ProtectedRoute>{Page}</ProtectedRoute>
        : Page,
      handle: { taskReference: route.taskReference, description: route.description },
    };
  })
);

  return (

/* <AuthProvider> */
    <RouterProvider router={router} />

  // </AuthProvider>

    
  );
}

export default App;
