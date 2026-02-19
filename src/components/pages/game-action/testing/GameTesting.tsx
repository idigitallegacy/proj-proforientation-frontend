import './GameTesting.css'
import {useGame} from "../../../../contexts/GameContext.tsx";
import {useState} from "react";
import {CheckCircle, Circle} from "lucide-react";
import { motion } from "framer-motion";

export default function GameTesting() {
    const { updateStep } = useGame();
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');
    const [error, setError] = useState('');

    // Три пункта чек-листа
    const [checks, setChecks] = useState({
        badInput: false,      // неверные входные данные
        wrongAnswer: false,   // неверный ответ
        wrongFormat: false,   // неверный формат
        divisionByZero: false,
    });

    const allChecked = checks.badInput && checks.wrongAnswer && checks.wrongFormat && checks.divisionByZero;

    const isFiniteDecimal = (numerator, denominator)  => {
        if (denominator === 0) {
            throw new Error("Denominator cannot be zero");
        }
        if (numerator === 0) {
            return true; // ноль представляется как 0.0
        }

        // Функция для нахождения НОД (алгоритм Евклида)
        const gcd = (a, b) => {
            a = Math.abs(a);
            b = Math.abs(b);
            while (b !== 0) {
                const temp = b;
                b = a % b;
                a = temp;
            }
            return a;
        };

        // Сокращаем дробь, используя НОД
        const commonDivisor = gcd(numerator, denominator);
        let denom = Math.abs(denominator) / commonDivisor; // знаменатель после сокращения (положительный)

        // Убираем все множители 2 и 5 из знаменателя
        while (denom % 2 === 0) {
            denom /= 2;
        }
        while (denom % 5 === 0) {
            denom /= 5;
        }

        // Если после удаления 2 и 5 осталась единица, то других простых множителей нет
        return denom === 1;
    }

    const isPerfectAnswers = (numA: number, numB: number, numC: number) => {
        const d = numB * numB - 4 * numA * numC;

        const x1Numerator = (-numB + Math.sqrt(Math.abs(d)));
        const x2Numerator = (-numB - Math.sqrt(Math.abs(d)));
        const denominator = 2 * numA;

        return !(isFiniteDecimal(x1Numerator, denominator) && isFiniteDecimal(x2Numerator, denominator));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const numA = parseFloat(a);
        const numB = parseFloat(b);
        const numC = parseFloat(c);

        // Проверка на валидные числа
        if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
            setError('Введите числа во все поля');
            return;
        }

        // Рассчитываем дискриминант
        const discriminant = numB * numB - 4 * numA * numC;

        // Копируем текущие отметки
        const newChecks = { ...checks };

        // 1. Неверные входные данные -- дробные числа
        if (numA % 1 !== 0 || numB % 1 !== 0 || numC % 1 !== 0) {
            newChecks.badInput = true;
        }

        if (numA === 0) {
            newChecks.divisionByZero = true;
        }

        // 2. Неверный ответ: дискриминант < 0 (функция выдаст неверный корень)
        if (discriminant < 0) {
            newChecks.wrongAnswer = true;
        }

        // 3. Неверный формат: дискриминант > 0 и не является полным квадратом
        if (numA !== 0 && discriminant > 0 && (!isPerfectAnswers(numA, numB, numC))) {
            newChecks.wrongFormat = true;
        }

        // Обновляем состояние
        setChecks(newChecks);

        // Если всё отмечено, переходим дальше
        if (newChecks.badInput && newChecks.wrongAnswer && newChecks.wrongFormat && newChecks.divisionByZero) {
            updateStep(); // вызываем переход к следующему шагу
        }
    };

    return (
        <motion.div
            className="game-page break-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
        >
            <div className="break-card">
                <h2 className="break-title">🧪 Давайте попробуем сломать эту функцию</h2>

                {/* Код функции */}
                <div className="code-block">
          <pre>
            <code>{`public class Solver {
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
            System.out.println("Roots: " + root1 + " и " + root2);
            
            return;
        }
            
        // x = -b / 2a
        double root = -b / (2*a);
        System.out.println("Root: " + root);
    }
}`}</code>
          </pre>
                </div>

                {/* Чек-лист (ненавязчивые названия) */}
                <div className="checklist">
                    <div className={`check-item ${checks.badInput ? 'checked' : ''}`}>
                        {checks.badInput ? <CheckCircle size={24} /> : <Circle size={24} />}
                        <span>Неверные входные данные</span>
                    </div>
                    <div className={`check-item ${checks.wrongAnswer ? 'checked' : ''}`}>
                        {checks.wrongAnswer ? <CheckCircle size={24} /> : <Circle size={24} />}
                        <span>Некорректный ответ</span>
                    </div>
                    <div className={`check-item ${checks.wrongFormat ? 'checked' : ''}`}>
                        {checks.wrongFormat ? <CheckCircle size={24} /> : <Circle size={24} />}
                        <span>Некорректный формат ответа</span>
                    </div>
                    <div className={`check-item ${checks.divisionByZero ? 'checked' : ''}`}>
                        {checks.divisionByZero ? <CheckCircle size={24} /> : <Circle size={24} />}
                        <span>Ошибка деления</span>
                    </div>
                </div>
                <h3>Введите коэффициенты уравнения:</h3>

                {/* Форма ввода коэффициентов */}
                <form onSubmit={handleSubmit} className="input-form">
                    <div className="input-group">
                        <label>a</label>
                        <input
                            type="number"
                            step="any"
                            value={a}
                            onChange={(e) => setA(e.target.value)}
                            placeholder="0"
                        />
                    </div>
                    <div className="input-group">
                        <label>b</label>
                        <input
                            type="number"
                            step="any"
                            value={b}
                            onChange={(e) => setB(e.target.value)}
                            placeholder="0"
                        />
                    </div>
                    <div className="input-group">
                        <label>c</label>
                        <input
                            type="number"
                            step="any"
                            value={c}
                            onChange={(e) => setC(e.target.value)}
                            placeholder="0"
                        />
                    </div>
                    {error && <div className="error-message">{error}</div>}
                    <motion.button
                        type="submit"
                        className="submit-button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={allChecked} // можно отключить после завершения, но не обязательно
                    >
                        Отправить
                    </motion.button>
                </form>

                {allChecked && (
                    <motion.div
                        className="completion-message"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        ✅ Все пункты выполнены! Переходим дальше...
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}