import React, { createContext, useContext, useEffect, useState } from 'react';
import {useCookies} from "react-cookie";
import {backendClient} from "../clients/backend.client.ts";
import type {GameStep} from "../types/game-step.enum.ts";

// Типы для игрока
export interface IUser {
    id: string;
    username: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUserProgress {
    id: string;
    userId: string;
    gameStep: GameStep;
    updatedAt: Date;
}

interface GameContextType {
    user: IUser | null;
    progress: IUserProgress | null;
    register: (username: string, password: string) => Promise<void>;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    updateStep: () => Promise<void>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<IUser | null>(null);
    const [progress, setProgress] = useState<IUserProgress | null>(null);
    const [cookies, setCookie, removeCookie] = useCookies(['token']);

    useEffect(() => {
        if (!cookies.token) {
            return;
        }

        backendClient.getMe(cookies.token)
            .catch(() => {
                removeCookie('token')
                setUser(null);
            })
            .then((profileInfo) => {
                if (!profileInfo) {
                    return;
                }

                setUser({
                    ...profileInfo,
                    createdAt: new Date(profileInfo.createdAt),
                    updatedAt: new Date(profileInfo.updatedAt),
                });
            });
    }, [cookies, removeCookie]);

    useEffect(() => {
        if (!user || !cookies.token) {
            return;
        }

        backendClient.getProgress(cookies.token)
            .then((progress) => {
                setProgress({
                    ...progress,
                    updatedAt: new Date(progress.updatedAt)
                })
            })
    }, [user, cookies]);

    const register = async (username: string, password: string) => {
        const response = await backendClient.register({username, password});

        setCookie('token', response.token, {
            secure: true,
            sameSite: 'strict',
        });
    }

    const login = async (username: string, password: string) => {
        const response = await backendClient.login({ username, password });

        setCookie('token', response.token, {
            secure: true,
            sameSite: 'strict',
        });
    };

    const updateStep = async () => {
        const response = await backendClient.updateProgressStep(cookies.token);

        setProgress({
            ...response,
            updatedAt: new Date(response.updatedAt)
        })
    }

    const logout = async () => {
        removeCookie('token');
        setUser(null);
    };

    return (
        <GameContext.Provider
            value={{
                user,
                progress,
                register,
                login,
                logout,
                updateStep,
            }}
        >
            {children}
        </GameContext.Provider>
    );
};

// Хук для удобного использования
export const useGame = () => {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};