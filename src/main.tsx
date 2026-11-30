import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Dogs from "./pages/Dogs";
import DogDetails from "./pages/DogDetails";
import DogsLayout from "./DogsLayout";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dogs" element={<DogsLayout />}>
          <Route index element={<Dogs />} />
          <Route path=":id" element={<DogDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
