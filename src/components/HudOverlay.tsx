export default function HudOverlay({ experiments, activeId, onSelect, theme, onToggleTheme }) {
    return (
        <div className="hud-layer">
            {/* Top Navbar */}
            <header
                className="hud-interactive"
                style={{
                    position: 'absolute',
                    top: '24px',
                    left: '32px',
                    right: '32px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <div>
                    <strong>JENTLE // CAPSULE</strong> <span style={{ opacity: 0.6 }}>by jentlechu</span>
                </div>
                <button onClick={onToggleTheme}>
                    {theme === 'light' ? 'NIGHT MODE' : 'DAY MODE'}
                </button>
            </header>

            {/* Right Edge Numbered Switcher Cards */}
            <nav
                className="hud-interactive"
                style={{
                    position: 'absolute',
                    right: '32px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                }}
            >
                {experiments.map((exp) => (
                    <button
                        key={exp.id}
                        onClick={() => onSelect(exp.id)}
                        style={{
                            padding: '12px 16px',
                            textAlign: 'left',
                            background: 'var(--glass-bg)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '14px',
                            backdropFilter: 'blur(12px)',
                            cursor: 'pointer',
                            fontWeight: activeId === exp.id ? '700' : '400',
                        }}
                    >
                        <div>/{exp.id}/</div>
                        <div style={{ fontSize: '0.8rem' }}>{exp.title}</div>
                    </button>
                ))}
            </nav>

            {/* Bottom-Left Telemetry Hint */}
            <footer
                style={{
                    position: 'absolute',
                    bottom: '24px',
                    left: '32px',
                    fontSize: '0.75rem',
                    fontFamily: 'monospace',
                    opacity: 0.65,
                }}
            >
                SYS.VER // 2000 · DRAG TO ORBIT · SCROLL TO ZOOM
            </footer>
        </div>
    );
}
