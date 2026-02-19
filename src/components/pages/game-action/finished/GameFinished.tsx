import './GameFinished.css'

import {useNavigate} from "react-router-dom";
import {useGame} from "../../../../contexts/GameContext.tsx";
import {Home, Sparkles} from "lucide-react";
import { motion } from "framer-motion";

export default function GameFinished() {
    const navigate = useNavigate();
    const { updateStep, logout } = useGame();

    const handleRestart = () => {
        updateStep();
        logout();
        navigate('/app');
    };

    const handleHome = () => {
        navigate('/');
    };

    return (
        <motion.div
            className="game-page final-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="final-card">
                <div className="final-emoji">
                    <Sparkles size={48} />
                    <span role="img" aria-label="fire">🔥</span>
                    <span role="img" aria-label="rocket">🚀</span>
                </div>

                <h1 className="final-title">Ты просто космос!</h1>

                <p className="final-message">
                    Ты прошёл все испытания, разобрался с кодом, нашёл баги, провёл ревью и узнал,
                    кто есть кто в IT. Михаил гордится тобой (и его уравнения больше не страшны).<br /><br />

                    И тем не менее, мы с тобой рассмотрели лишь меньшую часть того, чем занимается каждая из
                    ролей в IT-индустрии. Если вдруг заинтересуешься, более подробно с каждой из них ты сможешь ознакомиться
                    в университете (нуууу... или в процессе самообразования)<br /><br />

                    Feel free to ask me anything ;)
                </p>

                <div className="final-buttons">
                    <motion.button
                        className="final-button primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleHome}
                    >
                        <Home size={18} />
                        На главную
                    </motion.button>

                    <motion.button
                        className="final-button secondary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleRestart}
                    >
                        🔄 Пройти заново
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}