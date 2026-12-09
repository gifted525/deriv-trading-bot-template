import React, { useEffect, useMemo, useRef, useState } from 'react';
import './metric-trade-preview.scss';

type ExecutionMode = 'normal' | 'every-tick';
type BotStatus = 'idle' | 'running' | 'paused';

type Activity = {
    id: number;
    time: string;
    action: string;
    result: 'win' | 'loss' | 'pending';
    amount: string;
};

const STARTING_BALANCE = 9738.4;
const SYMBOL = 'Volatility 100 (1s)';

const formatMoney = (value: number) =>
    new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

const makeTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

const MetricMark = () => (
    <div className='metric-mark' aria-hidden='true'>
        <span className='metric-mark__crown'>⌃</span>
        <span className='metric-mark__letter'>M</span>
    </div>
);

const MetricTradePreview = () => {
    const [mode, setMode] = useState<ExecutionMode>('normal');
    const [status, setStatus] = useState<BotStatus>('idle');
    const [balance, setBalance] = useState(STARTING_BALANCE);
    const [ticks, setTicks] = useState(0);
    const [contracts, setContracts] = useState(0);
    const [wins, setWins] = useState(0);
    const [activity, setActivity] = useState<Activity[]>([
        { id: 1, time: makeTime(), action: 'Demo engine ready', result: 'pending', amount: '—' },
    ]);
    const activityId = useRef(2);

    const intervalMs = mode === 'every-tick' ? 260 : 1100;
    const modeLabel = mode === 'every-tick' ? 'Every tick' : 'Normal pace';
    const isRunning = status === 'running';

    useEffect(() => {
        if (!isRunning) return undefined;
        const interval = window.setInterval(() => {
            const won = Math.random() > 0.43;
            const delta = won ? 0.84 : -1;
            setTicks(current => current + 1);
            setContracts(current => current + 1);
            setWins(current => current + (won ? 1 : 0));
            setBalance(current => current + delta);
            setActivity(current =>
                [
                    {
                        id: activityId.current++,
                        time: makeTime(),
                        action: won ? 'Rise contract settled' : 'Fall contract settled',
                        result: won ? 'win' : 'loss',
                        amount: `${delta > 0 ? '+' : ''}${delta.toFixed(2)} USD`,
                    },
                    ...current,
                ].slice(0, 5)
            );
        }, intervalMs);
        return () => window.clearInterval(interval);
    }, [intervalMs, isRunning]);

    const winRate = useMemo(() => (contracts ? Math.round((wins / contracts) * 100) : 0), [contracts, wins]);

    const start = () => setStatus('running');
    const pause = () => setStatus('paused');
    const resume = () => setStatus('running');
    const stop = () => setStatus('idle');

    return (
        <main className='metric-preview'>
            <aside className='metric-sidebar'>
                <div className='metric-brand'>
                    <MetricMark />
                    <div>
                        <strong>METRIC TRADE</strong>
                        <span>POWERED BY DERIV</span>
                    </div>
                </div>
                <nav className='metric-nav' aria-label='Main navigation'>
                    <button className='metric-nav__item metric-nav__item--active'>
                        ⌂ <span>Dashboard</span>
                    </button>
                    <button className='metric-nav__item'>
                        ▦ <span>Bot builder</span>
                    </button>
                    <button className='metric-nav__item'>
                        ◌ <span>Markets</span>
                    </button>
                    <button className='metric-nav__item'>
                        ◴ <span>Activity</span>
                    </button>
                </nav>
                <div className='metric-sidebar__footer'>
                    <span className='metric-status-dot' /> Demo workspace
                    <small>Virtual funds only</small>
                </div>
            </aside>

            <section className='metric-content'>
                <header className='metric-header'>
                    <div>
                        <p className='metric-eyebrow'>BOT CONTROL CENTER</p>
                        <h1>Execution workspace</h1>
                    </div>
                    <div className='metric-account'>
                        <span className='metric-account__badge'>DEMO</span>
                        <div>
                            <strong>{formatMoney(balance)} USD</strong>
                            <small>Virtual balance</small>
                        </div>
                        <span className='metric-avatar'>BN</span>
                    </div>
                </header>

                <div className='metric-grid'>
                    <section className='metric-hero-card'>
                        <div className='metric-hero-card__topline'>
                            <span className='metric-live-pill'>
                                <span className='metric-status-dot' /> {status === 'idle' ? 'Ready to run' : status}
                            </span>
                            <span className='metric-safety-note'>No real trades</span>
                        </div>
                        <div className='metric-hero-card__main'>
                            <div>
                                <p className='metric-eyebrow'>ACTIVE STRATEGY</p>
                                <h2>Volatility pulse</h2>
                                <p className='metric-muted'>
                                    Testing Rise / Fall execution on <strong>{SYMBOL}</strong>.
                                </p>
                            </div>
                            <div className={`metric-loader ${isRunning ? 'metric-loader--active' : ''}`}>
                                <span>{status === 'paused' ? 'PAUSED' : isRunning ? 'LIVE' : 'IDLE'}</span>
                            </div>
                        </div>
                        <div className='metric-control-row'>
                            <button
                                className='metric-button metric-button--primary'
                                onClick={start}
                                disabled={isRunning}
                            >
                                <span>▶</span> Run
                            </button>
                            <button className='metric-button metric-button--soft' onClick={pause} disabled={!isRunning}>
                                <span>Ⅱ</span> Pause
                            </button>
                            <button
                                className='metric-button metric-button--soft'
                                onClick={resume}
                                disabled={status !== 'paused'}
                            >
                                <span>▶</span> Resume
                            </button>
                            <button
                                className='metric-button metric-button--ghost'
                                onClick={stop}
                                disabled={status === 'idle'}
                            >
                                Stop
                            </button>
                            <label className='metric-toggle'>
                                <span>Fast engine</span>
                                <input
                                    type='checkbox'
                                    checked={mode === 'every-tick'}
                                    onChange={event => setMode(event.target.checked ? 'every-tick' : 'normal')}
                                />
                                <i />
                            </label>
                        </div>
                        <div className='metric-control-hint'>
                            <span>{modeLabel}</span>
                            <span>Simulation cadence: {intervalMs}ms</span>
                            <span className='metric-hint-accent'>Virtual funds</span>
                        </div>
                    </section>

                    <section className='metric-side-card'>
                        <div className='metric-section-heading'>
                            <span>Execution mode</span>
                            <span className='metric-help'>?</span>
                        </div>
                        <div className='metric-mode-switch'>
                            <button
                                className={mode === 'normal' ? 'is-selected' : ''}
                                onClick={() => setMode('normal')}
                            >
                                Normal
                            </button>
                            <button
                                className={mode === 'every-tick' ? 'is-selected' : ''}
                                onClick={() => setMode('every-tick')}
                            >
                                Every tick
                            </button>
                        </div>
                        <p className='metric-muted metric-small'>
                            Every tick accelerates this demo simulation only. It does not change Deriv's hosted engine.
                        </p>
                        <div className='metric-mini-grid'>
                            <div>
                                <small>Ticks processed</small>
                                <strong>{ticks.toLocaleString()}</strong>
                            </div>
                            <div>
                                <small>Win rate</small>
                                <strong>{winRate}%</strong>
                            </div>
                        </div>
                    </section>

                    <section className='metric-quick-card'>
                        <div className='metric-quick-card__icon'>✦</div>
                        <div>
                            <p className='metric-eyebrow'>QUICK STRATEGY</p>
                            <h3>Momentum starter</h3>
                            <p>Launch a controlled demo strategy with one click.</p>
                        </div>
                        <button onClick={start} aria-label='Start quick strategy'>
                            →
                        </button>
                    </section>

                    <section className='metric-activity-card'>
                        <div className='metric-section-heading'>
                            <span>Live execution preview</span>
                            <span className='metric-live-label'>
                                <span className='metric-status-dot' /> {modeLabel}
                            </span>
                        </div>
                        <div className='metric-table'>
                            {activity.map(item => (
                                <div className='metric-table__row' key={item.id}>
                                    <span>{item.time}</span>
                                    <strong>{item.action}</strong>
                                    <span className={`metric-result metric-result--${item.result}`}>{item.amount}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <footer className='metric-footer'>
                    Metric Trade demo preview <span>•</span> Powered by Deriv infrastructure <span>•</span> No
                    real-money execution
                </footer>
            </section>
        </main>
    );
};

export default MetricTradePreview;
