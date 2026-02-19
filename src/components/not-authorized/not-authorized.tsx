import './not-authorized.css'
import { ArrowLeft, Lock } from 'lucide-react';
import GameAuth from "../game-auth/GameAuth.tsx";
import {Link} from "react-router-dom";

export default function NotAuthorized() {
    return (
        <div className="not-authorized">
            <div className="not-authorized-container">
                <Lock size={48} className="lock-icon" />
                <h2>Доступ ограничен</h2>
                <p>Чтобы играть, необходимо войти в свой аккаунт.</p>
                <GameAuth />
                <Link to="/" className="back-home-link">Вернуться на главную</Link>
            </div>
        </div>
    );
};