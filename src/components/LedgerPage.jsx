import React, { useState, useEffect, useRef } from 'react';
import './LedgerPage.css';

export const LedgerPage = () => {
    // Initial Mock Data
    const [entries, setEntries] = useState([
        { id: 1, text: "Opening Balance", amount: 1540.00, status: 'settled' },
        { id: 2, text: "Rent payment", amount: -850.00, status: 'settled' },
        { id: 3, text: "Grocery run", amount: -124.50, status: 'settled' },
        { id: 4, text: "Freelance deposit", amount: 600.00, status: 'settled' },
    ]);

    const [inputValue, setInputValue] = useState("");
    const bottomRef = useRef(null);

    // Scroll to bottom when entries change
    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [entries]);

    // Effect to settle fresh ink
    useEffect(() => {
        const hasFresh = entries.some(e => e.status === 'fresh');
        if (hasFresh) {
            // Wait a moment then "dry" the ink
            const timer = setTimeout(() => {
                setEntries(current =>
                    current.map(e => e.status === 'fresh' ? { ...e, status: 'settled' } : e)
                );
            }, 800); // 800ms of "wet" look
            return () => clearTimeout(timer);
        }
    }, [entries]);

    const calculateBalance = () => {
        return entries.reduce((acc, curr) => acc + curr.amount, 0);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && inputValue.trim()) {
            const parts = inputValue.split(' ');
            const lastPart = parts[parts.length - 1];
            const possibleAmount = parseFloat(lastPart);

            let text = inputValue;
            let amount = 0;

            // Basic parsing logic
            if (!isNaN(possibleAmount)) {
                amount = possibleAmount;
                // Heuristic: remove amount from text if it's at the end
                // text = parts.slice(0, -1).join(' '); // Optional: keep raw or clean?
                // PRD says "Text aligns... amounts appear slightly after".
                // Let's keep the full text for now or clean it.
                // If I clean it, it looks more magical.
                // Let's clean it.
                text = parts.slice(0, -1).join(' ');
            }

            // Fallback if no amount logic
            if (amount === 0 && (inputValue.includes('spent') || inputValue.includes('paid'))) {
                // Try to find any number? For now, stick to explicit end-of-line number.
            }

            const newEntry = {
                id: Date.now(),
                text: text || inputValue, // Fallback if text became empty
                amount: amount,
                status: 'fresh'
            };

            setEntries([...entries, newEntry]);
            setInputValue("");
        }
    };

    const balance = calculateBalance();

    return (
        <div className="ledger-page">
            <header className="ledger-header">
                <span className="date">GENERAL LEDGER</span>
            </header>

            <div className="ledger-body">
                {entries.map(entry => (
                    <div key={entry.id} className="ledger-row">
                        <span className={`entry-text ${entry.status === 'fresh' ? 'fresh' : ''}`}>
                            {entry.text}
                        </span>
                        <span
                            className={`entry-amount ${entry.amount < 0 ? 'amount-negative' : 'amount-positive'} ${entry.status === 'fresh' ? 'fresh' : ''}`}
                        >
                            {entry.amount.toFixed(2)}
                        </span>
                    </div>
                ))}

                <div className="ledger-row input-row">
                    <input
                        type="text"
                        placeholder="Write entry..."
                        autoFocus
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    {/* Hidden element to scroll to */}
                    <div ref={bottomRef} style={{ float: 'left', clear: 'both' }}></div>
                </div>
            </div>

            <div className="ledger-footer">
                <span>Balance carried fwd</span>
                <span>{balance.toFixed(2)}</span>
            </div>
        </div>
    );
};
