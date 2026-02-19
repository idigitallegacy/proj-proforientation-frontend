import {useState, useEffect} from 'react';
import './Textwriter.css';

interface TypewriterProps {
    text: string;
    speed?: number;
    delay?: number;
    cursorChar?: string;
    className?: string;
}

const Textwriter: React.FC<TypewriterProps> = ({
                                                   text,
                                                   speed = 100,
                                                   delay = 500,
                                                   cursorChar = '|',
                                               }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isStarted, setIsStarted] = useState(false);
    const [showCursor, setShowCursor] = useState(true);

    // Эффект для старта с задержкой
    useEffect(() => {
        const startTimer = setTimeout(() => {
            setIsStarted(true);
        }, delay);

        return () => clearTimeout(startTimer);
    }, [delay]);

    // Эффект мигания курсора
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);

        return () => clearInterval(cursorInterval);
    }, []);

    // Основной эффект печати
    useEffect(() => {
        if (!isStarted) return;

        // Имитация произвольной задержки между символами
        const charSpeed = speed + Math.random() * speed;

        const timer = setTimeout(() => {
            if (currentIndex < text.length) {
                setDisplayedText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
            }
        }, charSpeed); // Удаление быстрее печати

        return () => clearTimeout(timer);
    }, [currentIndex, isStarted, text, speed]);

    return (
        <>
            {displayedText}
            <span className={`cursor ${!showCursor ? 'cursor-hidden' : ''}`}>{cursorChar}</span>
        </>
    );
};

export default Textwriter;