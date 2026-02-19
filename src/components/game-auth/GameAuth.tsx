import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {Gamepad2, Key, Plus, User, X} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import './GameAuth.css';

interface GameAuthProps {
    onSuccess?: () => void;
}

enum AuthActionType {
    Login = 'Login',
    Register = 'Register',
}

const GameAuth: React.FC<GameAuthProps> = ({ onSuccess }) => {
    const { login, register, user, logout } = useGame();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [action, setAction] = useState(AuthActionType.Login);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const usernameTrimmed = username.trim();
        const passwordTrimmed = password.trim();

        if (!usernameTrimmed) {
            setError('Введите логин');
            return;
        }

        if (!passwordTrimmed) {
            setError('Введите пароль');
        }

        const promise = action === AuthActionType.Login
            ? login(usernameTrimmed, passwordTrimmed)
            : register(usernameTrimmed, passwordTrimmed);

        promise
            .catch((error) => {
                if (error?.response?.status === 404) {
                    setError('Пользователь не найден')
                    throw error;
                }

                setError(error?.response?.data?.message || error?.message);
                throw error;
            })
            .then(() => {
                setUsername('');
                setPassword('');
                setError('');
                setIsModalOpen(false);
                onSuccess?.();
            });
    };

    // Если уже авторизован — показываем профиль
    if (user) {
        return (
            <div className="game-auth-profile">
                <div className="profile-info">
                    <div className="profile-avatar">
                        <User size={20} />
                    </div>
                    <div className="profile-details">
                        <span className="profile-name">{user.username}</span>
                        <span className="profile-stats">
              Очки: TBD
            </span>
                    </div>
                </div>
                <button className="logout-button" onClick={logout}>
                    Выйти
                </button>
            </div>
        );
    }

    // Не авторизован — показываем кнопку входа
    return (
        <>
            <div className={"auth-buttons-wrapper"}>
                <motion.button
                    className="auth-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        setIsModalOpen(true);
                        setAction(AuthActionType.Login);
                    }}
                >
                    <Key size={20} />
                    Войти
                </motion.button>
                <div> или </div>
                <motion.button
                    className="register-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        setIsModalOpen(true);
                        setAction(AuthActionType.Register);
                    }}
                >
                    <Plus size={20} />
                    Зарегистрироваться
                </motion.button>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        className="auth-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsModalOpen(false)}
                    >
                        <motion.div
                            className="auth-modal"
                            initial={{ scale: 0.9, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 20, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="auth-modal-close"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <X size={20} />
                            </button>

                            <div className="auth-modal-header">
                                <Gamepad2 size={32} />
                                <h2>{action === AuthActionType.Login ? 'Вход' : 'Регистрация'}</h2>
                                <p>{action === AuthActionType.Login ? 'Авторизуйся' : 'Зарегистрируйся'}, чтобы мой сайтик узнал тебя получше.</p>
                            </div>

                            <form onSubmit={handleLogin} className="auth-form">
                                <div className="form-group">
                                    <label htmlFor="username">Логин</label>
                                    <div className="input-wrapper">
                                        <User size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            id="username"
                                            placeholder="Например: username"
                                            value={username}
                                            onChange={(e) => {
                                                setUsername(e.target.value);
                                                setError('');
                                            }}
                                            autoComplete="off"
                                            autoFocus
                                        />
                                    </div>
                                    <label htmlFor="password">Пароль</label>
                                    <div className="input-wrapper">
                                        <User size={18} className="input-icon" />
                                        <input
                                            type="password"
                                            id="password"
                                            placeholder="Например: Password123"
                                            value={password}
                                            onChange={(e) => {
                                                setPassword(e.target.value);
                                                setError('');
                                            }}
                                            autoComplete="off"
                                        />
                                    </div>
                                    {error && <span className="error-message">{error}</span>}
                                </div>

                                <motion.button
                                    type="submit"
                                    className="submit-button"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {action === AuthActionType.Login ? 'Войти' : 'Присоединиться'}
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default GameAuth;
