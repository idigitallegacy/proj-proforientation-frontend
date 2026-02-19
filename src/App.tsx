import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GamePage from "./components/pages/game/GamePage.tsx";
import HomePage from "./components/pages/home/HomePage.tsx";
import {GameProvider} from "./contexts/GameContext.tsx";
import {CookiesProvider} from "react-cookie";
import GameAction from "./components/pages/game-action/GameAction.tsx";

function App() {
    return (
        <BrowserRouter>
            <CookiesProvider>
                <GameProvider>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/app" element={<GamePage />} />
                        <Route path="/app/game" element={<GameAction />} />
                    </Routes>
                </GameProvider>
            </CookiesProvider>
        </BrowserRouter>
    );
}

export default App;
