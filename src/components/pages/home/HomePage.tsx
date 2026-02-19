import {useState, useEffect, useCallback} from 'react';
import { motion } from 'framer-motion';
import {
    Code,
    Gamepad2,
    Rocket,
    ChevronRight,
    Sparkles,
    BookOpen,
    Infinity,
    Flag, BadgeQuestionMark
} from 'lucide-react';
import './HomePage.css';
import CodeBackground from "../../code-background/CodeBackground.tsx";
import Textwriter from "../../textwriter/Textwriter.tsx";
import SpeakerModal from "./speaker-modal/SpeakerModal.tsx";
import { useNavigate } from "react-router-dom";
import {useSwipeable} from "react-swipeable";

const HomePage: React.FC = () => {
    const [isSpeakerModalOpen, setIsSpeakerModalOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const swipeHandlers = useSwipeable({
        onSwipedLeft: () => {
            setCurrentStep((currentStep + 1) % steps.length);
        },
        onSwipedRight: () => {
            setCurrentStep(currentStep > 0 ? currentStep - 1 : steps.length - 1);
        },
        trackMouse: true,        // позволяет перетаскивать мышью (имитация свайпа)
        delta: 50,              // минимальное расстояние в px для срабатывания жеста
        preventScrollOnSwipe: true, // предотвращает скролл во время горизонтального свайпа
        rotationAngle: 0,       // строго горизонтальные свайпы
    });

    const navigate = useNavigate();

    const onModalClose = useCallback(() => setIsSpeakerModalOpen(false), []);
    const onModalOpen = useCallback(() => setIsSpeakerModalOpen(true), []);

    const steps = [
        {
            title: "Знакомство с разработкой",
            description: "Узнаем, какие профессии существуют в разработке и чем занимаются программисты",
            icon: <BookOpen className="step-icon" />,
            color: "#3B82F6"
        },
        {
            title: "Приложение с нуля",
            description: "Разработаем наше первое приложение",
            icon: <Code className="step-icon" />,
            color: "#8B5CF6"
        },
        {
            title: "Сопровождение приложения",
            description: "Улучшим разработанное приложение с учетом пользовательского опыта",
            icon: <Infinity className="step-icon" />,
            color: "#10B981"
        },
        {
            title: "Поиск багов",
            description: "Найдем ошибки в разработанном нами приложении",
            icon: <Flag className="step-icon" />,
            color: "#F59E0B"
        },
        {
            title: "Управляющий состав",
            description: "Почувствуем себя в роли наставника для junior-специалиста",
            icon: <Rocket className="step-icon" />,
            color: "#EC4899"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep(prev => (prev + 1) % steps.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [currentStep]);

    const currentStepData = steps[currentStep];

    return (
        <section className="hero-section">
            { isSpeakerModalOpen && (<SpeakerModal onClose={onModalClose} /> ) }
            <CodeBackground />

            <div className="hero-container">
                <div className="hero-content">
                    {/* Верхняя часть с меткой */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hero-badge"
                    >
                        <Sparkles size={16} />
                        <span>Профориентация</span>
                    </motion.div>

                    {/* Главный заголовок */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hero-title"
                    >
                        <span className="gradient-text">
                            <Textwriter delay={500} cursorChar={'|'} text={'Привет, ${username}'} />
                        </span>
                    </motion.h1>

                    {/* Описание */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hero-description"
                    >
                        Меня зовут Михаил, я middle backend-разработчик в одной из компаний, предоставляющей в аренду сервера и домены.
                        Сегодня я постараюсь не только объяснить, кто такие айтишники и чем они занимаются, но и дать каждому
                        из вас возможность почувствовать себя настоящим разработчиком :)<br /><br />

                        P.S. Этот сайт и мини-игра сделаны за один день, возможны баги ;)
                    </motion.p>

                    {/* Карточка текущего этапа */}
                    <motion.div
                        {...swipeHandlers}
                        key={currentStep}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="current-step-card"
                        style={{ borderLeftColor: currentStepData.color }}
                    >
                        <div className="step-header">
                            <div className="step-icon-wrapper" style={{ backgroundColor: `${currentStepData.color}20` }}>
                                {currentStepData.icon}
                            </div>
                            <div>
                                <h3>{currentStepData.title}</h3>
                                <p>{currentStepData.description}</p>
                            </div>
                        </div>
                        <div className="step-progress">
                            {steps.map((_, index) => (
                                <button
                                    key={index}
                                    className={`step-dot ${index === currentStep ? 'active' : ''}`}
                                    onClick={() => setCurrentStep(index)}
                                    style={{ backgroundColor: index === currentStep ? currentStepData.color : '#E5E7EB' }}
                                    aria-label={`Перейти к шагу ${index + 1}`}
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Интерактивная часть */}
                    <div className="hero-interactive">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                navigate('/app')
                            }}
                            className="cta-button"
                        >
                            <Gamepad2 size={20} />
                            Почувствовать себя разработчиком
                            <ChevronRight size={20} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onModalOpen}
                            className="about-button"
                        >
                            <BadgeQuestionMark size={20} />
                            Подробнее о спикере
                            <ChevronRight size={20} />
                        </motion.button>
                    </div>
                </div>

                {/* Правая часть с 3D элементом */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="hero-visual"
                >
                    <div className="cube">
                        <div className="cube-face front">{`<Code />`}</div>
                        <div className="cube-face back">JavaScript</div>
                        <div className="cube-face right">Python</div>
                        <div className="cube-face left">React</div>
                        <div className="cube-face top">Dev</div>
                        <div className="cube-face bottom">Career</div>
                    </div>

                    <div className="floating-elements">
                        <div className="floating-tag" style={{ animationDelay: '0s' }}>Frontend</div>
                        <div className="floating-tag" style={{ animationDelay: '0.5s' }}>Backend</div>
                        <div className="floating-tag" style={{ animationDelay: '1s' }}>Mobile</div>
                        <div className="floating-tag" style={{ animationDelay: '1.5s' }}>AI/ML</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HomePage;
