import {AnimatePresence, motion} from "framer-motion";
import './GameImplementation.css'
import {useState} from "react";
import {Server, TestTube, X} from "lucide-react";
import {useGame} from "../../../../contexts/GameContext.tsx";

export default function GameImplementation() {
    const { updateStep } = useGame();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <motion.div
            className="game-page backend-code-screen"
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
        >
            <div className="backend-card">
                <h2 className="backend-title">🔧 Эта функция уже реализована</h2>

                <p className="backend-description">
                    Разрабатывать на телефонах — то ещё удовольствие, поэтому мы уже написали за вас код.
                    Но в реальной работе бэкендеры не просто пишут функции — они их <strong>проектируют,
                    оптимизируют, покрывают тестами и интегрируют с базами данных</strong>.
                    Усложнение этой простой задачи (например, обработка комплексных корней,
                    валидация входных данных, работа с большими числами) — вот где начинается настоящая работа.
                </p>

                <div className="code-block">
          <pre>
            <code>{
`public class Solver {
    // Функия main -- точка входа в программу. В общем случае, мы должны принимать
    // String[] args, но для иллюстративности принимаем коэффициенты
    // a, b и c из уравнения ax^2 + bx + c = 0
    public static void main(int a, int b, int c) {
        // Вычисляем дискриминант
        double discriminant = b*b - 4*a*c;
        
        if (discriminant > 0) {
            // x_(1,2) = +- sqrt(discriminant) / 2a
            double root1 = (-b + Math.sqrt(discriminant)) / (2*a);
            double root2 = (-b - Math.sqrt(discriminant)) / (2*a);
            System.out.println("Roots: " + root1 + " and " + root2);
            
            return;
        }
            
        // x = -b / 2a
        double root = -b / (2*a);
        System.out.println("Root: " + root);
    }
}`
            }</code>
          </pre>
                </div>

                <p className="backend-note">
                    А ещё бэкендеры пишут юнит-тесты, чтобы такие уравнения не подводили Михаила.
                    Однако иногда эту задачу на себя берут тестировщики.
                </p>

                <motion.button
                    className="next-button"
                    whileHover={{scale: 1.05}}
                    whileTap={{scale: 0.95}}
                    onClick={() => setIsModalOpen(true)}
                >
                    Далее →
                </motion.button>
            </div>
            <AnimatePresence>
                {isModalOpen && <motion.div
                    className="roles-modal-overlay"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    onClick={() => setIsModalOpen(false)}
                >
                    <motion.div
                        className="roles-modal"
                        initial={{scale: 0.8, y: 50, opacity: 0}}
                        animate={{scale: 1, y: 0, opacity: 1}}
                        exit={{scale: 0.8, y: 50, opacity: 0}}
                        transition={{type: 'spring', damping: 25, stiffness: 300}}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="roles-modal-close" onClick={() => {
                            setIsModalOpen(false);
                            updateStep();
                        }}>
                            <X size={20}/>
                        </button>

                        <h2 className="roles-modal-title">
                            <span className="gradient-text">Роли в разработке</span> (бэкенд)
                        </h2>

                        <div className="roles-grid">
                            <div className="role-card">
                                <div className="role-icon-wrapper">
                                    <Server size={32}/>
                                </div>
                                <h3>Backend-разработчик</h3>
                                <p>
                                    Отвечает за серверную логику, базы данных, API. Пишет код, который работает «под
                                    капотом».
                                    В нашем случае — реализует решатель уравнений, обрабатывает ошибки, оптимизирует.
                                </p>
                            </div>

                            <div className="role-card">
                                <div className="role-icon-wrapper">
                                    <TestTube size={32}/>
                                </div>
                                <h3>Тестировщик (QA)</h3>
                                <p>
                                    Ищет баги, придумывает тестовые сценарии, проверяет крайние случаи (например,
                                    деление на ноль,
                                    отрицательный дискриминант). Без него Михаил бы получил неверные ответы.
                                </p>
                            </div>
                        </div>

                        <div className="roles-modal-footer">
                            <div className="coffee-note">
                                <span>Бэкенд и тестировщик — неразлучные друзья в мире IT.</span>
                            </div>
                            <motion.button
                                className="roles-modal-button"
                                whileHover={{scale: 1.05}}
                                whileTap={{scale: 0.95}}
                                onClick={() => {
                                    setIsModalOpen(false);
                                    updateStep();
                                }}
                            >
                                Понятно
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
                }
            </AnimatePresence>
        </motion.div>
)
    ;
};