import { BrowserRouter, Route, Routes } from "react-router-dom";
import { GameGrid } from "../../widgets/games-list/ui/GameGrid";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GameGrid />} />
      </Routes>
    </BrowserRouter>
  );
};
