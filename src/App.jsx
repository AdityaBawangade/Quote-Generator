import { useState } from "react";

function App() {
  const quotes = [
    {
      text: "The best way to predict the future is to create it.",
      author: "Peter Drucker",
    },
    {
      text: "Stay hungry, stay foolish.",
      author: "Steve Jobs",
    },
    {
      text: "Success is not final, failure is not fatal.",
      author: "Winston Churchill",
    },
    {
      text: "Dream big and dare to fail.",
      author: "Norman Vaughan",
    },
  ];

  const [quote, setQuote] = useState(quotes[0]);
  const [darkMode, setDarkMode] = useState(false);

  const generateQuote = () => {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * quotes.length);
    } while (
      quotes[randomIndex].text === quote.text &&
      quotes[randomIndex].author === quote.author
    );

    setQuote(quotes[randomIndex]);
  };

  const copyQuote = async () => {
    const text = `"${quote.text}" - ${quote.author}`;
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    }
  };

  const containerClasses = darkMode
    ? "min-h-screen bg-slate-950 text-slate-100"
    : "min-h-screen bg-gradient-to-br from-sky-100 via-slate-100 to-violet-100 text-slate-950";

  const cardClasses = darkMode
    ? "bg-slate-900/90 border border-white/10 text-slate-100 shadow-2xl shadow-black/30"
    : "bg-white/95 border border-slate-200 text-slate-950 shadow-2xl shadow-slate-200/60";

  const quoteBoxClasses = darkMode
    ? "relative mt-10 rounded-[1.75rem] border border-slate-700/80 bg-slate-950/80 p-10 text-left shadow-xl shadow-slate-950/20 backdrop-blur-xl"
    : "relative mt-10 rounded-[1.75rem] border border-indigo-500/10 bg-white/100 p-10 text-left shadow-xl shadow-indigo-500/10 backdrop-blur-xl";

  const toggleButtonClasses = darkMode
    ? "inline-flex cursor-pointer items-center rounded-full border border-slate-600 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-indigo-400 hover:bg-slate-800"
    : "inline-flex cursor-pointer items-center rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-sm font-medium text-slate-950 transition hover:border-indigo-400 hover:bg-slate-50";

  return (
    <div className={`${containerClasses} flex items-center justify-center px-4 py-10`}> 
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.16),transparent_24%)] pointer-events-none" />
      <div className={`relative w-full max-w-3xl overflow-hidden rounded-4xl p-8 sm:p-10 ${cardClasses}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-indigo-500/90">Motivation</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl" style={{ color: darkMode ? '#e2e8f0' : '#000' }}>
              Daily inspiration in one click
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={toggleButtonClasses}
          >
            {darkMode ? "Light mode" : "Dark mode"}
          </button>
        </div>

        <div className={quoteBoxClasses}>
          <div className="absolute -left-8 -top-8 text-[5rem] font-black text-indigo-100/70 dark:text-indigo-200/20">
            “
          </div>
          <p className="relative text-2xl leading-relaxed tracking-tight font-semibold sm:text-3xl" style={{ color: darkMode ? undefined : '#000' }}>
            {quote.text}
          </p>
          <p className="mt-8 text-right text-xl font-semibold" style={{ color: darkMode ? '#a1a5b0' : '#1f2937' }}>
            — {quote.author}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={generateQuote} 
            className="rounded-3xl bg-indigo-600 px-5 py-3 text-base font-semibold text-white transition hover:bg-indigo-700 cursor-pointer"
          >
            New Quote
          </button>
          <button
            type="button"
            onClick={copyQuote}
            className="rounded-3xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Copy Quote
          </button>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            Tip: Use the button to refresh the quote and copy it to your clipboard instantly.
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
