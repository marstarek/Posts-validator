import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppRoute from "./router/AppRoute";
import "./index.css";
import { Toaster } from "react-hot-toast";
// Create one QueryClient instance
const queryClient = new QueryClient();
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
     <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 4000,
        style: { background: "#333", color: "#fff" },
      }}
    />
   
      <QueryClientProvider client={queryClient}>
        <AppRoute />
      </QueryClientProvider>
 
  </React.StrictMode>
);