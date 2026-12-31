
import { useState } from 'react';
import {
  Braces,
  RotateCcw,
  Trophy,
  Zap,
  Brain,
  Target,
  Flame,
  CheckCircle2,
  XCircle,
  Terminal,
} from 'lucide-react';

const challenges = [
  {
    category: 'EVENT LOOP',
    difficulty: 'HARD',
    code: `console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => {
  console.log('C');
  queueMicrotask(() => console.log('D'));
});

Promise.resolve().then(() => console.log('E'));

console.log('F');`,
    question: 'What is the exact output order?',
    options: [
      'A F C D E B',
      'A F C E D B',
      'A C E D F B',
      'A F B C E D',
    ],
    answer: 1,
    explanation:
      'Synchronous code executes first: A, F. Promise callbacks enter the microtask queue. C runs and schedules D using queueMicrotask. E was already queued, so it executes before D. Finally, the setTimeout callback B runs as a macrotask.',
  },
  {
    category: 'CLOSURES & SCOPE',
    difficulty: 'HARD',
    code: `function createCounter() {
  let count = 0;

  return {
    increment() {
      return ++count;
    },
    getCount() {
      return count;
    }
  };
}

const a = createCounter();
const b = createCounter();

a.increment();
a.increment();
b.increment();

console.log(a.getCount(), b.getCount());`,
    question: 'What will be printed?',
    options: [
      '3 3',
      '2 1',
      '2 0',
      '1 2',
    ],
    answer: 1,
    explanation:
      'Every createCounter() call creates a separate lexical environment. Object a has its own count, which becomes 2. Object b has a separate count, which becomes 1. Closures preserve access to their own surrounding variables.',
  },
  {
    category: 'THIS KEYWORD',
    difficulty: 'EXPERT',
    code: `const user = {
  name: 'Harshit',

  regular() {
    return this.name;
  },

  arrow: () => this.name
};

const name = 'Global';

console.log(user.regular());
console.log(user.arrow());`,
    question: 'Which statement is correct in an ES module?',
    options: [
      'Harshit, Harshit',
      'Global, Global',
      'Harshit, undefined',
      'undefined, Harshit',
    ],
    answer: 2,
    explanation:
      'The regular method receives user as its this value, so it returns Harshit. The arrow function does not have its own this. It captures the surrounding module-level this, which is undefined in an ES module. Therefore user.arrow() returns undefined.',
  },
  {
    category: 'TYPE COERCION',
    difficulty: 'EXPERT',
    code: `console.log([] == ![]);
console.log([] === ![]);
console.log(null == undefined);
console.log(null === undefined);`,
    question: 'What is the exact output?',
    options: [
      'true true true true',
      'false false true false',
      'true false true false',
      'false true false true',
    ],
    answer: 2,
    explanation:
      '![] evaluates to false because arrays are truthy. During loose equality, [] converts to an empty string, then to 0, while false converts to 0. Therefore [] == ![] is true. Strict equality is false because their types differ. null == undefined is true, but strict equality is false.',
  },
  {
    category: 'ASYNC JAVASCRIPT',
    difficulty: 'EXPERT',
    code: `async function execute() {
  try {
    return 'A';
  } finally {
    return 'B';
  }
}

execute().then(console.log);`,
    question: 'What will the Promise resolve to?',
    options: [
      'A',
      'B',
      'undefined',
      'It throws an error',
    ],
    answer: 1,
    explanation:
      'A return statement inside finally overrides a return from the try block. The async function therefore resolves its Promise with B. This is an important JavaScript control-flow behavior.',
  },
  {
    category: 'HOISTING & TDZ',
    difficulty: 'EXPERT',
    code: `console.log(typeof a);
console.log(typeof b);

var a = 10;
let b = 20;`,
    question: 'What happens when this code executes?',
    options: [
      'undefined, undefined',
      'undefined, number',
      'undefined, ReferenceError',
      'ReferenceError, ReferenceError',
    ],
    answer: 2,
    explanation:
      'The var declaration is hoisted and initialized with undefined, so typeof a returns undefined. The let declaration is hoisted but remains uninitialized in its Temporal Dead Zone until its declaration is evaluated. Accessing b with typeof inside that zone throws ReferenceError.',
  },
  {
    category: 'OBJECT REFERENCES',
    difficulty: 'HARD',
    code: `const original = {
  nested: { value: 10 }
};

const copy = { ...original };

copy.nested.value = 99;

console.log(original.nested.value);
console.log(original === copy);
console.log(original.nested === copy.nested);`,
    question: 'What is the output?',
    options: [
      '10, false, false',
      '99, false, true',
      '99, true, true',
      '10, true, false',
    ],
    answer: 1,
    explanation:
      'Object spread creates a shallow copy. The outer objects are different references, but the nested object is shared. Updating copy.nested.value also changes original.nested.value. Therefore the output is 99, false, true.',
  },
  {
    category: 'PROTOTYPE CHAIN',
    difficulty: 'EXPERT',
    code: `function Developer() {}

Developer.prototype.level = 'Junior';

const dev = new Developer();

dev.level = 'Senior';

delete dev.level;

console.log(dev.level);
console.log(dev.hasOwnProperty('level'));`,
    question: 'What will be printed?',
    options: [
      'Senior, true',
      'undefined, false',
      'Junior, false',
      'Junior, true',
    ],
    answer: 2,
    explanation:
      'Initially level is inherited from Developer.prototype. Assigning dev.level creates an own property that shadows the prototype property. delete removes only the own property. Property lookup then finds Junior on the prototype. hasOwnProperty returns false.',
  },
  {
    category: 'ARRAY INTERNALS',
    difficulty: 'HARD',
    code: `const numbers = [1, 2, 3];

const result = numbers
  .map(n => {
    if (n === 2) return;
    return n * 2;
  })
  .filter(Boolean);

console.log(result);
console.log(numbers);`,
    question: 'What are the two outputs?',
    options: [
      '[2, 4, 6] and [1, 2, 3]',
      '[2, 6] and [1, 2, 3]',
      '[1, 3] and [1, 2, 3]',
      '[2, undefined, 6] and [1, 2, 3]',
    ],
    answer: 1,
    explanation:
      'map creates a new array. For n = 1 and 3 it returns 2 and 6. For n = 2, return without a value produces undefined. filter(Boolean) removes undefined because it is falsy. The original numbers array remains unchanged.',
  },
  {
    category: 'ADVANCED OPERATORS',
    difficulty: 'EXPERT',
    code: `let x = 1;

const result = x++ + ++x + x++;

console.log(result, x);`,
    question: 'What is the final output?',
    options: [
      '6 4',
      '7 4',
      '7 3',
      '8 4',
    ],
    answer: 1,
    explanation:
      'Post-increment returns the old value and then increments. First x++ returns 1, leaving x = 2. Next ++x increments to 3 and returns 3. Finally x++ returns 3 and leaves x = 4. The sum is 1 + 3 + 3 = 7.',
  },
];

export function CodeGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const challenge = challenges[index];

  const progress = ((index + (finished ? 1 : 0)) / challenges.length) * 100;

  const chooseAnswer = (option: number) => {
    if (selected !== null) return;

    setSelected(option);

    if (option === challenge.answer) {
      setScore((value) => value + 1);
    }
  };

  const next = () => {
    if (index === challenges.length - 1) {
      setFinished(true);
      return;
    }

    setIndex((value) => value + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  const percentage = Math.round((score / challenges.length) * 100);

  const getRank = () => {
    if (score === 10) return 'JAVASCRIPT MASTER';
    if (score >= 8) return 'SENIOR ENGINEER';
    if (score >= 6) return 'STRONG DEVELOPER';
    if (score >= 4) return 'RISING DEVELOPER';
    return 'JUNIOR DEVELOPER';
  };

  const getMessage = () => {
    if (score === 10) return 'Flawless execution. You truly understand JavaScript internals.';
    if (score >= 8) return 'Outstanding! Your JavaScript fundamentals are seriously strong.';
    if (score >= 6) return 'Impressive work. A little more practice will make you even better.';
    if (score >= 4) return 'Good attempt. Review the explanations and challenge yourself again.';
    return 'JavaScript has tricks! Learn from your mistakes and come back stronger.';
  };

  return (
    <section
      id="code-game"
      className="relative py-20 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-purple/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-cyan/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 section-padding max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-purple text-sm tracking-widest mb-4 block">
            &lt;CodeQuest /&gt;
          </span>

          <h2 className="font-display text-4xl min-[390px]:text-5xl sm:text-6xl font-bold text-white">
            TEST YOUR <span className="gradient-text">CODE IQ</span>
          </h2>

          <p className="font-body text-white/60 mt-3">
            Ten advanced JavaScript challenges. Only true problem solvers
            can achieve a perfect score.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3 mt-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-pink/30 bg-pink/10 text-pink font-mono text-xs">
              <Flame size={14} />
              HARDCORE MODE
            </span>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan/30 bg-cyan/10 text-cyan font-mono text-xs">
              <Target size={14} />
              10 CHALLENGES
            </span>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple/30 bg-purple/10 text-purple font-mono text-xs">
              <Brain size={14} />
              EXPERT LEVEL
            </span>
          </div>
        </div>

        {/* Game Container */}
        <div className="glass rounded-3xl border border-white/10 overflow-hidden shadow-2xl">

          {/* Progress Bar */}
          <div className="h-1.5 bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-cyan via-purple to-pink transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {finished ? (
            /* Results Screen */
            <div className="p-8 sm:p-16 text-center">

              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-cyan/20 blur-2xl" />
                  <Trophy
                    size={76}
                    className="relative text-cyan"
                    style={{ filter: 'drop-shadow(0 0 20px #00F0FF)' }}
                  />
                </div>
              </div>

              <p className="font-mono text-white/50 mb-3 tracking-widest">
                CHALLENGE COMPLETE
              </p>

              <h3 className="font-display text-6xl sm:text-8xl font-bold gradient-text">
                {score}/{challenges.length}
              </h3>

              <p className="font-mono text-cyan mt-4 text-lg">
                {percentage}% ACCURACY
              </p>

              <div className="max-w-md mx-auto mt-8 p-6 rounded-2xl bg-black/30 border border-white/10">
                <div className="flex items-center justify-center gap-2 text-purple mb-3">
                  <Trophy size={18} />
                  <span className="font-mono text-sm tracking-widest">
                    YOUR RANK
                  </span>
                </div>

                <h4 className="font-display text-2xl text-white font-bold">
                  {getRank()}
                </h4>

                <p className="text-white/60 text-sm mt-3 leading-relaxed">
                  {getMessage()}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mt-8">
                <div className="p-4 rounded-xl bg-green-400/5 border border-green-400/20">
                  <CheckCircle2 className="mx-auto text-green-400 mb-2" />
                  <p className="text-2xl font-bold text-green-400">{score}</p>
                  <p className="text-xs text-white/50">Correct</p>
                </div>

                <div className="p-4 rounded-xl bg-pink/5 border border-pink/20">
                  <XCircle className="mx-auto text-pink mb-2" />
                  <p className="text-2xl font-bold text-pink">
                    {challenges.length - score}
                  </p>
                  <p className="text-xs text-white/50">Incorrect</p>
                </div>
              </div>

              <button
                onClick={restart}
                className="btn-cyber inline-flex items-center gap-2 mt-10"
              >
                <RotateCcw size={18} className="text-cyan" />
                Play Again
              </button>
            </div>
          ) : (
            /* Question Screen */
            <>
              <div className="grid min-w-0 lg:grid-cols-[1.1fr_1fr]">

                {/* Code Panel */}
                <div className="min-w-0 p-5 sm:p-10 bg-black/40 border-b lg:border-b-0 lg:border-r border-white/10">

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                    <span className="font-mono text-cyan text-sm flex items-center gap-2">
                      <Braces size={18} />
                      CHALLENGE {index + 1}/{challenges.length}
                    </span>

                    <span className="font-mono text-white/40 text-sm">
                      SCORE {score}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-purple text-xs tracking-widest">
                      {challenge.category}
                    </span>

                    <span className="font-mono text-pink text-xs border border-pink/30 px-3 py-1 rounded-full">
                      {challenge.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-white/40 text-xs font-mono mb-3">
                    <Terminal size={15} />
                    JAVASCRIPT
                  </div>

                  <pre className="min-h-40 flex items-center p-4 sm:p-5 rounded-2xl bg-black border border-cyan/20 text-cyan text-xs sm:text-sm leading-relaxed overflow-x-auto whitespace-pre-wrap break-words">
                    <code>{challenge.code}</code>
                  </pre>

                  <div className="mt-6 flex items-center gap-2 text-white/30 text-xs font-mono">
                    <Zap size={14} />
                    READ THE CODE CAREFULLY
                  </div>
                </div>

                {/* Answer Panel */}
                <div className="min-w-0 p-5 sm:p-10">

                  <h3 className="font-display text-2xl sm:text-3xl text-white mb-7">
                    {challenge.question}
                  </h3>

                  <div className="space-y-3">
                    {challenge.options.map((option, optionIndex) => {
                      const correct =
                        selected !== null &&
                        optionIndex === challenge.answer;

                      const wrong =
                        selected === optionIndex &&
                        optionIndex !== challenge.answer;

                      return (
                        <button
                          key={optionIndex}
                          onClick={() => chooseAnswer(optionIndex)}
                          disabled={selected !== null}
                          className={`w-full text-left p-4 rounded-xl border font-mono text-xs sm:text-sm transition-all duration-300 ${
                            correct
                              ? 'border-green-400 bg-green-400/10 text-green-300'
                              : wrong
                                ? 'border-pink bg-pink/10 text-pink'
                                : 'border-white/10 bg-white/5 text-white/70 hover:border-cyan/50 hover:text-white'
                          } ${
                            selected !== null && !correct && !wrong
                              ? 'opacity-40'
                              : ''
                          }`}
                        >
                          <span className="text-white/30 mr-3">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>

                          {option}

                          {correct && (
                            <CheckCircle2
                              size={17}
                              className="inline ml-2 text-green-400"
                            />
                          )}

                          {wrong && (
                            <XCircle
                              size={17}
                              className="inline ml-2 text-pink"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  {selected !== null && (
                    <div className="mt-6 p-4 rounded-xl bg-purple/10 border border-purple/20 animate-fade-in">
                      <div className="flex items-center gap-2 mb-3">
                        {selected === challenge.answer ? (
                          <CheckCircle2
                            size={18}
                            className="text-green-400"
                          />
                        ) : (
                          <XCircle size={18} className="text-pink" />
                        )}

                        <span
                          className={`font-mono text-sm font-bold ${
                            selected === challenge.answer
                              ? 'text-green-400'
                              : 'text-pink'
                          }`}
                        >
                          {selected === challenge.answer
                            ? 'CORRECT ANSWER!'
                            : 'INCORRECT ANSWER'}
                        </span>
                      </div>

                      <p className="font-body text-white/70 text-sm leading-relaxed">
                        {challenge.explanation}
                      </p>
                    </div>
                  )}

                  {selected !== null && (
                    <button
                      onClick={next}
                      className="mt-6 w-full btn-cyber flex items-center justify-center gap-2"
                    >
                      <Zap size={18} className="text-cyan" />

                      {index === challenges.length - 1
                        ? 'View Final Results'
                        : 'Next Challenge'}
                    </button>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between gap-3 px-5 sm:px-10 py-4 border-t border-white/10 bg-black/20">
                <span className="font-mono text-xs text-white/30">
                  CODEQUEST // HARDCORE
                </span>

                <span className="font-mono text-xs text-white/40">
                  {index + 1} OF {challenges.length}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-8">
          <p className="font-mono text-xs text-white/30 tracking-widest">
            THINK DEEPER. DEBUG SMARTER. CODE BETTER.
          </p>
        </div>
      </div>
    </section>
  );
}
