import './CodeReview.css'
import {useState} from "react";
import {AlertCircle, CheckSquare, Crown, Square, Users, X} from "lucide-react";
import {AnimatePresence, motion} from "framer-motion";
import {useGame} from "../../../../contexts/GameContext.tsx";

interface Comment {
    text: string;
    isCorrect: boolean;
}

const TeamLeadModal = ({ onClose, onUnderstand, feedbackMessage }) => {
    return (
        <motion.div
            className="roles-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="roles-modal"
                initial={{ scale: 0.8, y: 50, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.8, y: 50, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="roles-modal-close" onClick={onClose}>
                    <X size={20} />
                </button>

                <div className="success-message">
                    {feedbackMessage}
                </div>

                <h2 className="roles-modal-title">
                    <span className="gradient-text">Руководящие роли</span>
                </h2>

                <div className="roles-grid">
                    <div className="role-card">
                        <div className="role-icon-wrapper">
                            <Users size={32} />
                        </div>
                        <h3>Team Lead</h3>
                        <p>
                            Отвечает за архитектуру, проводит код-ревью, помогает команде расти,
                            общается с менеджерами и заказчиком. Сочетает технические и менеджерские навыки.
                        </p>
                    </div>

                    <div className="role-card">
                        <div className="role-icon-wrapper">
                            <Crown size={32} />
                        </div>
                        <h3>System Architect</h3>
                        <p>
                            Проектирует высокоуровневую структуру системы, выбирает технологии,
                            определяет стандарты и best practices. Решает сложные технические проблемы.
                        </p>
                    </div>
                </div>

                <div className="roles-modal-footer">
                    <div className="coffee-note">
                        <span>Без сильного лида даже самый крутой код может превратиться в хаос.</span>
                    </div>
                    <motion.button
                        className="roles-modal-button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onUnderstand}
                    >
                        Понятно
                    </motion.button>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default function CodeReview() {
    const { updateStep } = useGame();

    const [selected, setSelected] = useState<number[]>([]);
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [showFeedbackMessage, setShowFeedbackMessage] = useState(false);

    const [isTeamLeadModalOpen, setIsTeamLeadModalOpen] = useState(false);

    const handleCodeReviewNext = () => {
        setIsTeamLeadModalOpen(true);
    };

    const handleTeamLeadUnderstand = () => {
        setIsTeamLeadModalOpen(false);
        updateStep()
    };

    const comments: Comment[] = [
        { text: 'Стоит использовать BigDecimal для финансовой точности.', isCorrect: false },
        { text: 'Метод main не должен содержать логику, лучше вынести в отдельный метод.', isCorrect: true },
        { text: 'Отсутствует JavaDoc для публичного метода.', isCorrect: true },
        { text: 'Нет обработки случая, когда a очень маленькое (риск деления на ноль).', isCorrect: false },
        { text: 'Использование System.out.println в бизнес-логике затрудняет тестирование.', isCorrect: true },
        { text: 'Названия переменных (a, b, c) неинформативны, лучше использовать coefficientA и т.д.', isCorrect: true },
        { text: 'Отсутствует обработка некорректных входных данных (например, буквы вместо чисел).', isCorrect: false },
        { text: 'Повторное вычисление 2*a в нескольких местах — вынести в переменную.', isCorrect: true },
        { text: 'Не хватает unit-тестов для проверки крайних случаев.', isCorrect: false },
        { text: 'Магические числа (1e-10) лучше вынести в константу с пояснением.', isCorrect: true },
        { text: 'Нет обработки случая, когда дискриминант близок к нулю из-за погрешностей.', isCorrect: true },
        { text: 'Отсутствует обработка исключений', isCorrect: false },
    ];

    const toggleComment = (index: number) => {
        setSelected(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
        setShowFeedbackMessage(false);
    };

    const handleSubmit = () => {
        // Определяем правильные индексы
        const correctIndices = comments
            .map((c, idx) => (c.isCorrect ? idx : -1))
            .filter(idx => idx !== -1);

        // Проверяем, что выбраны все правильные и ни одного неправильного
        const correctSelected = correctIndices.filter(idx => selected.includes(idx));
        const incorrectSelected = correctIndices.filter(idx => !comments[idx].isCorrect);

        if (correctSelected.length > 4 && correctSelected.length < 7 && incorrectSelected.length < 3) {
            setFeedbackMessage(`Почти верно. На самом деле, правильные комментарии, которые можно дать этому коду таковы: ${comments.filter((comment) => comment.isCorrect).join(' ')}`);
            setShowFeedbackMessage(false);
            handleCodeReviewNext();
        } else if (correctSelected.length === 7 && incorrectSelected.length === 0) {
            setFeedbackMessage('Абсолютно верно! Может, ты - будущий тимлид?');
            setShowFeedbackMessage(false);
            handleCodeReviewNext();
        } else {
            setFeedbackMessage('Выбраны не все верные замечания или есть лишние. Попробуйте ещё раз.');
            setShowFeedbackMessage(true);
        }
    };

    return (
        <motion.div
            className="game-page review-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
        >
            <div className="review-card">
                <h2 className="review-title">🔍 Код-ревью</h2>
                <p className="review-description">
                    Код написан, но прежде чем отправить его в прод, нужно провести код-ревью.
                    Какие замечания действительно важны? Выберите <strong>все правильные</strong>.
                </p>

                <div className="code-block">
          <pre>
            <code>{`public class Solver {
    public static boolean isFiniteDecimal(double numerator, double denominator) {
        if (denominator == 0) {
            throw new IllegalArgumentException("Denominator cannot be zero");
        }
        if (numerator == 0) {
            return true; // ноль представляется как 0.0
        }

        // Сокращаем дробь, используя НОД
        double gcd = gcd(Math.abs(numerator), Math.abs(denominator));
        double denom = Math.abs(denominator) / gcd; // знаменатель после сокращения (положительный)

        // Убираем все множители 2 и 5 из знаменателя
        while (denom % 2 == 0) {
            denom /= 2;
        }
        while (denom % 5 == 0) {
            denom /= 5;
        }

        // Если после удаления 2 и 5 осталась единица, то других простых множителей нет
        return denom == 1;
    }

    // Алгоритм Евклида для нахождения НОД
    private static double gcd(double a, double b) {
        while (b != 0) {
            double temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }
    
    private static void printFullEquation(double a, double b, double discriminant) {
        System.out.println("Roots: (" + (-b) + " + sqrt(" + discriminant + ")) / " + (2*a) +
                                   " and (" + (-b) + " - sqrt(" + discriminant + ")) / " + (2*a));
    }

  public static void main(String[] args) {
      double a = 4;
      double b = 1;
      double c = 0;

        if (a == 0) {
            System.out.println("This is not a quadratic equasion");
            return;
        }
        double discriminant = b*b - 4*a*c;
        
        
        if (discriminant < 0) {
            System.out.println("There's no real roots");
            return;
        } 
        
        if (discriminant == 0 && isFiniteDecimal(-b, 2 * a)) {
            double root = -b / (2*a);
            System.out.println("Root: " + root);
            return;
        }
        
        if (discriminant == 0) {
            // Некрасивый ответ => печатаем полное уравнение
            printFullEquation(a, b, discriminant);
            return;
        }
        
        double sqrtD = Math.sqrt(discriminant);
        double x1Numerator = -b + sqrtD;
        double x2Numerator = -b - sqrtD;

        if (Math.abs(sqrtD - Math.round(sqrtD)) > 1e-10) {
          // Некрасивый ответ => печатаем полное уравнение
          printFullEquation(a, b, discriminant);
          return;
        }
        
        if (!isFiniteDecimal(x1Numerator, 2 * a) || !isFiniteDecimal(x2Numerator, 2 * a)) {
            // Некрасивый ответ => печатаем полное уравнение
            printFullEquation(a, b, discriminant);
            return;
        }
        
        // Целочисленный корень
        double root1 = (x1Numerator) / (2*a);
        double root2 = (x2Numerator) / (2*a);
        System.out.println("Roots: " + root1 + " and " + root2);
  }
}`}</code>
          </pre>
                </div>

                <div className="comments-list">
                    {comments.map((comment, idx) => (
                        <div
                            key={idx}
                            className={`comment-item ${selected.includes(idx) ? 'selected' : ''}`}
                            onClick={() => toggleComment(idx)}
                        >
                            {selected.includes(idx) ? <CheckSquare size={20} /> : <Square size={20} />}
                            <span>{comment.text}</span>
                        </div>
                    ))}
                </div>

                <motion.button
                    className="review-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmit}
                    disabled={selected.length === 0}
                >
                    Отправить на доработку
                </motion.button>
                {!isTeamLeadModalOpen &&  showFeedbackMessage && (<div className="feedback-message">
                    <AlertCircle size={20} />
                    {feedbackMessage}
                </div>)}
            </div>
            <AnimatePresence>
                {isTeamLeadModalOpen && (
                    <TeamLeadModal
                        onClose={handleTeamLeadUnderstand}
                        onUnderstand={handleTeamLeadUnderstand}
                        feedbackMessage={feedbackMessage}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}