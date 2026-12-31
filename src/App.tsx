import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePlaceholder } from "./ui/HomePlaceholder";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePlaceholder />} />
        <Route path="*" element={<HomePlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
}
