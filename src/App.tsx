import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { usePortfolioStore } from "./state/usePortfolioStore";
import { CvPage } from "./ui/cv/CvPage";
import { HomePage } from "./ui/pages/HomePage";
import { NotFoundPage } from "./ui/pages/NotFoundPage";
import { WhoamiPage } from "./ui/pages/WhoamiPage";
import { SudoEasterEgg } from "./ui/primitives/SudoEasterEgg";

export function App() {
  const theme = usePortfolioStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <BrowserRouter>
      <SudoEasterEgg />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cv" element={<CvPage />} />
        <Route path="/whoami" element={<WhoamiPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
