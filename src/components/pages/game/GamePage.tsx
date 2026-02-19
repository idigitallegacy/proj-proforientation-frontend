import {Link, useNavigate} from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Code,
    Cpu,
    Users,
    Rocket,
    Trophy,
    Shield,
    Zap,
    Target,
    Award,
    ChevronRight,
    TrendingUp, Wrench, Globe, Timer
} from 'lucide-react';
import './GamePage.css';
import {useGame} from "../../../contexts/GameContext.tsx";
import GameAuth from "../../game-auth/GameAuth.tsx";

const GamePage = () => {
    const { user } = useGame();
    const navigate = useNavigate();

    // Если пользователь авторизован — показываем интерфейс игры (заглушка)
    if (user) {
        navigate(`/app/game`);
    }

    // Неавторизован — лендинг-знакомство с IT
    return (
        <div className="game-page landing">
            <section className="final-cta-section">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="final-cta-card"
                >
                    <h3>Без <span className="gradient-text">лишних</span> слов</h3>
                    <p>Присоединяйся и познакомься с профессией прямо сейчас.</p>
                    <GameAuth onSuccess={() => {navigate(`/app/game`)}} />
                </motion.div>
            </section>

            {/* Блок преимуществ IT */}
            <section className="features-section">
                <h2 className="section-title">Почему IT — это <span className="gradient-text">твой выбор</span></h2>
                <div className="stats-container">
                    <div className="stat-item">
                        <div className="stat-number">4.5M+</div>
                        <div className="stat-label">вакансий в мире</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">~230K</div>
                        <div className="stat-label">медианная зарплата уровня middle в Санкт-Петербурге</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">53%</div>
                        <div className="stat-label">разработчиков работает удаленно в РФ</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">Низкий</div>
                        <div className="stat-label">порог входа — нужен только компьютер</div>
                    </div>
                </div>
                <div className="features-grid">
                    <FeatureCard
                        icon={<TrendingUp size={32} />}
                        title="Востребованность"
                        description="IT-специалисты нужны в каждой компании. Рынок растёт, а специалистов не хватает."
                    />
                    <FeatureCard
                        icon={<Zap size={32} />}
                        title="Высокий доход"
                        description="Зарплаты разработчиков — одни из самых высоких на рынке. Джун стартует от 100к."
                    />
                    <FeatureCard
                        icon={<Shield size={32} />}
                        title="Удалёнка"
                        description="Работай из любой точки мира. В IT это стандарт, а не привилегия [коллегам из офиса соболезную]"
                    />
                    <FeatureCard
                        icon={<Cpu size={32} />}
                        title="Творчество"
                        description="Каждый день ты создаёшь что-то новое. Код — это конструктор для идей."
                    />
                    <FeatureCard
                        icon={<Rocket size={32} />}
                        title="Карьерный рост"
                        description="От стажёра до тимлида за 3–5 лет. Возможности растут с опытом."
                    />
                    <FeatureCard
                        icon={<Users size={32} />}
                        title="Сообщество"
                        description="Тысячи митапов, конференций и чатов. IT — это дружная тусовка."
                    />
                    <FeatureCard
                        icon={<Timer size={32} />}
                        title="Отсрочка от армии"
                        description="Наиприятнейший бонус для выпускников, отучившихся в профильных ВУЗах и работающих в IT-компаниях."
                    />
                </div>
            </section>
        </div>
    );
};

// Вспомогательные компоненты
const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        className="feature-card"
        whileHover={{ y: -5, borderColor: '#8b5cf6' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
    >
        <div className="feature-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
    </motion.div>
);

export default GamePage;