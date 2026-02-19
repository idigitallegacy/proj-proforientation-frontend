import './FixedScreen.css'

import { motion } from "framer-motion";
import {CheckCircle} from "lucide-react";
import {useGame} from "../../../../contexts/GameContext.tsx";

export default function FixedScreen() {
    const { updateStep } = useGame();

    return (
        <motion.div
            className="game-page fixes-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
        >
            <div className="fixes-card">
                <h2 className="fixes-title">🔧 Что нужно исправить</h2>
                <p className="fixes-description">
                    Мы нашли несколько проблем в нашей функции. Давай их исправим, чтобы она работала корректно!
                </p>

                <div className="fixes-list">
                    <div className="fix-item">
                        <CheckCircle size={24} className="fix-icon" />
                        <div>
                            <strong>Тип входных данных</strong> – использовать <code>double</code> вместо <code>int</code>, чтобы поддерживать дробные коэффициенты.
                        </div>
                    </div>
                    <div className="fix-item">
                        <CheckCircle size={24} className="fix-icon" />
                        <div>
                            <strong>Проверка на квадратное уравнение</strong> – добавить условие <code>a != 0</code>, иначе уравнение не является квадратным.
                        </div>
                    </div>
                    <div className="fix-item">
                        <CheckCircle size={24} className="fix-icon" />
                        <div>
                            <strong>Красивый вывод корней</strong> – если дискриминант не является полным квадратом или дробь непредставима в виде десятичной дроби, выводить корни в виде <code>( -b ± √D ) / (2a)</code>, а не десятичных приближений.
                        </div>
                    </div>
                    <div className="fix-item">
                        <CheckCircle size={24} className="fix-icon" />
                        <div>
                            <strong>Отрицательный дискриминант</strong> – обрабатывать случай комплексных корней или выводить сообщение, что действительных корней нет (уже есть, но можно уточнить).
                        </div>
                    </div>
                </div>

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

                <motion.button
                    className="next-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => updateStep() }
                >
                    Далее →
                </motion.button>
            </div>
        </motion.div>
    );
}