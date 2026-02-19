import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, Coffee, Cpu, Lightbulb, Users, Briefcase, Lock } from 'lucide-react';
import './GameActionIdea.css';
import {useGame} from "../../../../contexts/GameContext.tsx";
import GameAuth from "../../../game-auth/GameAuth.tsx";

export default function GameActionIdea() {
    const { user, updateStep } = useGame();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showJoke, setShowJoke] = useState(false);

    const handleButtonClick = () => {
        setIsModalOpen(true);
    };

    return (
        <div className="game-page">
            <div className="game-content-authenticated">
                {!showJoke ? (
                    <>
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="game-welcome"
                        >
                            🎉 Привет, {user?.username}!
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="game-question"
                        >
                            Мы вошли в систему. Осталось еще 15 минут, чтобы придумать, чем мы тут всем классом будем заниматься.
                        </motion.p>

                        <motion.div
                            className="button-group"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <button className="choice-button primary" onClick={handleButtonClick}>
                                <Coffee size={20} />
                                Хорошо
                            </button>
                            <button className="choice-button secondary" onClick={handleButtonClick}>
                                <Cpu size={20} />
                                А ниче тот факт что я уже все придумал?
                            </button>
                        </motion.div>
                    </>
                ) : (
                    <motion.div
                        className="final-joke-container"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <h2 className="joke-main-title">Шучу, я уже все придумал :)</h2>

                        <p className="joke-description">
                            Мы с вами будем разрабатывать простую, но от этого не менее полезную функцию —{' '}
                            <strong>решение квадратных уравнений на языке Java</strong>.
                        </p>

                        <div className="joke-problem">
                            <p>
                                <span role="img" aria-label="problem">🧮</span>{' '}
                                Михаилу очень тяжко даются квадратные уравнения. Но несмотря на слабую математическую базу,
                                он очень хорош в программировании и алгоритмах. Необходимо реализовать решатель квадратных
                                уравнений, который помог бы Михаилу.
                            </p>
                        </div>

                        <p className="joke-note">
                            Ну и, конечно, писать код на листочке или телефоне – не очень разумная затея,
                            а ноутбук со всем необходимым для разработки на Java вряд ли лежит у тебя под рукой.
                            Поэтому непосредственно написанием кода мы заниматься не будем.
                        </p>

                        <div className="java-info">
                            <p>
                                Java — достаточно простой и кросс-платформенный строго типизированный язык,
                                позволяющий решить абсолютно любую задачу. А ещё он способен запуститься{' '}
                                <span className="java-teapot">даже на чайнике</span> (при должном уровне оптимизации, конечно).
                            </p>
                        </div>

                        <p className="joke-ps">
                            P.S. Списывать математику никого не призываю. Ходят слухи, что это плохо :)
                        </p>

                        <motion.button
                            className="joke-action-button"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateStep()}
                        >
                            Го разрабатывать
                        </motion.button>
                    </motion.div>
                )}
            </div>

            {/* Модалка с описанием ролей */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        className="roles-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => {
                            setIsModalOpen(false);
                            setShowJoke(true);
                        }}
                    >
                        <motion.div
                            className="roles-modal"
                            initial={{ scale: 0.8, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, y: 50, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="roles-modal-close" onClick={() => {
                                setIsModalOpen(false);
                                setShowJoke(true);
                            }}>
                                <X size={20} />
                            </button>

                            <h2 className="roles-modal-title">
                                <span className="gradient-text">Управленческий состав</span> в IT
                            </h2>

                            <div className="roles-grid">
                                <div className="role-card">
                                    <div className="role-icon-wrapper">
                                        <Lightbulb size={32} />
                                    </div>
                                    <h3>Product Owner</h3>
                                    <p>
                                        Отвечает за видение продукта, приоритеты задач, общается с заказчиком.
                                        Решает, <strong className="role-highlight">ЧТО</strong> делать.
                                    </p>
                                </div>

                                <div className="role-card">
                                    <div className="role-icon-wrapper">
                                        <Briefcase size={32} />
                                    </div>
                                    <h3>Project Manager</h3>
                                    <p>
                                        Планирует сроки, ресурсы, контролирует выполнение, убирает препятствия.
                                        Решает, <strong className="role-highlight">КАК</strong> и <strong className="role-highlight">КОГДА</strong> делать.
                                    </p>
                                </div>
                            </div>

                            <div className="roles-modal-footer">
                                <div className="coffee-note">
                                    <Coffee size={18} />
                                    <span>Вместе они создают тот самый «хаос», в котором разработчики пишут код и пьют кофе.
                                        Однако без процессов в IT не выжить.
                                        Главное, чтобы эти процессы не превращались в 30-дневные согласования походов на обед по пропускам.</span>
                                </div>
                                <motion.button
                                    className="roles-modal-button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        setShowJoke(true);
                                    }}
                                >
                                    Понятно
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};