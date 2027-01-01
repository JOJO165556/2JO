import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CvPage } from "./ui/cv/CvPage";
import { HomePage } from "./ui/pages/HomePage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cv" element={<CvPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
