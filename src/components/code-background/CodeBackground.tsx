import './CodeBackground.css';
import { useEffect, useState } from 'react';
import {
    ADJECTIVES,
    CODE_LINES,
    COMMENTS,
    NOUNS,
    PHRASES,
    TECH_WORDS,
    TODOS,
    VERBS
} from '../pages/home/code-lines.constants';

// Тип для одной строки со всеми параметрами
interface CodeLineItem {
    id: number;          // для key
    text: string;
    type: 'comment' | 'function' | 'variable' | 'default';
    left: string;
    fontSize: string;
    opacity: number;
    color: string;
    animationDelay: string;
}

const CodeBackground: React.FC = () => {
    const [codeLines, setCodeLines] = useState<CodeLineItem[]>([]);



    // ---- Генераторы случайных слов/фраз (без изменений) ----
    const getRandomWord = () => {
        const allWords = [...TECH_WORDS, ...VERBS, ...NOUNS, ...ADJECTIVES];
        return allWords[Math.floor(Math.random() * allWords.length)];
    };
    const getRandomPhrase = () => PHRASES[Math.floor(Math.random() * PHRASES.length)];
    const getRandomComment = () => COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
    const getRandomTodo = () => TODOS[Math.floor(Math.random() * TODOS.length)];

    const generateCodeLine = (): string => {
        const templates = [
            `const ${getRandomWord()} = "${getRandomWord()}";`,
            `function ${getRandomWord()}() { return ${Math.random() > 0.5 ? 'true' : 'false'}; }`,
            `console.log("${getRandomPhrase()}");`,
            `// ${getRandomComment()}`,
            `export const ${getRandomWord()} = () => { /* magic */ };`,
            `if(${getRandomWord()}) { ${getRandomWord()}(); }`,
            `const ${getRandomWord()} = [${Array.from({ length: Math.floor(Math.random() * 3) + 2 }, () => `"${getRandomWord()}"`).join(', ')}];`,
            `// TODO: ${getRandomTodo()}`,
            `${getRandomWord()}.${getRandomWord()} = "${getRandomWord()}";`,
            `for(let i = 0; i < ${Math.floor(Math.random() * 100) + 1}; i++) { ${getRandomWord()}(); }`
        ];
        return templates[Math.floor(Math.random() * templates.length)];
    };

    // Определяем тип строки для data-type
    const getLineType = (line: string): CodeLineItem['type'] => {
        if (line.includes('//')) return 'comment';
        if (line.includes('function')) return 'function';
        if (line.includes('const') || line.includes('let') || line.includes('var')) return 'variable';
        return 'default';
    };

    // ОДНОКРАТНАЯ генерация всех параметров при монтировании
    useEffect(() => {
        const linesCount = 30; // можно увеличить до 30-40
        const newLines: CodeLineItem[] = [];

        for (let i = 0; i < linesCount; i++) {
            const text = Math.random() > 0.5
                ? CODE_LINES[Math.floor(Math.random() * CODE_LINES.length)]
                : generateCodeLine();

            const delay = Math.random() * 20;

            newLines.push({
                id: i,
                text,
                type: getLineType(text),
                left: `${Math.random() * 100}%`,
                fontSize: `${0.7 + Math.random() * 0.6}rem`,
                opacity: 0.05 + Math.random() * 0.05,
                color: `hsl(${Math.random() * 60 + 200}, 70%, 65%)`, // более светлые тона
                animationDelay: `${delay}s`,
            });
        }

        setCodeLines(newLines);
    }, []); // пустой массив зависимостей — выполнится только 1 раз

    return (
        <div className="code-background">
            {codeLines.map((line) => (
                <div
                    key={line.id}
                    className="code-line"
                    data-type={line.type}
                    style={{
                        left: line.left,
                        fontSize: line.fontSize,
                        opacity: line.opacity,
                        color: line.color,
                        animationDelay: line.animationDelay
                    }}
                >
                    {line.text}
                </div>
            ))}
        </div>
    );
};

export default CodeBackground;