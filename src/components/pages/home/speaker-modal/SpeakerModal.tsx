import React from 'react';
import { motion } from 'framer-motion';
import { X, User, Calendar, GraduationCap, Briefcase, Award } from 'lucide-react';
import './SpeakerModal.css'; // стили
import ProfilePhoto from '../../../../assets/img/profile-photo.jpg';


interface SpeakerModalProps {
    onClose: () => void;
}

const SpeakerModal: React.FC<SpeakerModalProps> = ({ onClose }) => {
    // Данные спикера (можно вынести в константы)
    const speaker = {
        name: 'Макаров Михаил',
        age: 23,
        education: 'НИУ ИТМО, Бакалавриат (Информационные системы и технологии)',
        experience: [
            {
                period: '2025 — настоящее время',
                role: 'Core developer',
                company: 'Собственнный продукт [пока секрет :)]',
            },
            {
                period: '2025 — настоящее время',
                role: 'Middle Backend-разработчик',
                company: 'Хостинг-провайдер',
            },
            {
                period: '2023 — 2025',
                role: 'Стажёр → Backend-разработчик',
                company: 'Финтех-сервис (криптовалюты)',
            },
        ],
    };

    // Обработчик клика по оверлею (закрытие)
    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <motion.div
            className="modal-overlay"
            onClick={handleOverlayClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
        >
            <motion.div
                className="modal-content"
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            >
                {/* Кнопка закрытия */}
                <button className="modal-close" onClick={onClose}>
                    <X size={20} />
                </button>

                <div className="modal-layout">
                    {/* Левая колонка — фото и контакты (заглушка) */}
                    <div className="modal-left">
                        <div className="speaker-avatar">
                            <img
                                style={{
                                    width: '130%',
                                    margin: '-50px 0 0 50px'
                                }}
                                src={ProfilePhoto}
                                alt={speaker.name}
                            />
                        </div>
                        <h2 className="speaker-name">{speaker.name}</h2>
                        <div className="speaker-age">
                            <Calendar size={16} />
                            <span>{speaker.age} года</span>
                        </div>
                    </div>

                    {/* Правая колонка — детальная информация */}
                    <div className="modal-right">
                        <div className="info-section">
                            <div className="section-header">
                                <GraduationCap size={18} />
                                <h3>Образование</h3>
                            </div>
                            <p>{speaker.education}</p>
                        </div>

                        <div className="info-section">
                            <div className="section-header">
                                <Briefcase size={18} />
                                <h3>Опыт работы</h3>
                            </div>
                            <div className="experience-list">
                                {speaker.experience.map((exp, index) => (
                                    <div key={index} className="experience-item">
                                        <div className="experience-period">{exp.period}</div>
                                        <div className="experience-role">{exp.role}</div>
                                        <div className="experience-company">{exp.company}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Можно добавить иконку достижений */}
                        <div className="info-section">
                            <div className="section-header">
                                <Award size={18} />
                                <h3>Ключевые навыки</h3>
                            </div>
                            <div className="skills-tags">
                                <span>JavaScript</span>
                                <span>Java</span>
                                <span>Kotlin</span>
                                <span>PostgreSQL</span>
                                <span>ELK stack</span>
                                <span>Docker</span>
                                <span>Kubernetes</span>
                                <span>REST API</span>
                                <span>gRPC</span>
                                <span>Microservices</span>
                                <span>Highload</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default SpeakerModal;