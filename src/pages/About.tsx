import { Linkedin } from 'lucide-react';

export default function About() {
    return (
        <div className="section">
            <div className="container">

                {/* Mission */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '8rem', alignItems: 'center' }}>
                    <div>
                        <span className="badge">Our Mission</span>
                        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Democratizing Quantitative Finance</h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', lineHeight: '1.7' }}>
                            We believe that sophisticated investment strategies shouldn't be limited to hedge funds and institutional investors.
                            FactorLab was built to bring institutional-grade research, backtested data, and systematic rules to the Indian retail investor.
                        </p>
                    </div>
                    <div style={{ height: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                        <img
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
                            alt="Quantitative Finance Data Visualization"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                </div>

                {/* Philosophy */}
                <div style={{ marginBottom: '8rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto 8rem' }}>
                    <span className="badge">Our Philosophy</span>
                    <h2 style={{ marginBottom: '2rem' }}>Data Over Options.<br />Rules Over Emotions.</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                        Human bias is the biggest destroyer of wealth. We remove the guesswork by relying on factors—proven attributes of securities that drive returns.
                        Momentum, Low Volatility, Quality, and Value are not just buzzwords to us; they are the mathematical pillars of our portfolios.
                    </p>
                </div>

                {/* Team */}
                <div>
                    <div className="section-header text-center">
                        <span className="badge">The Team</span>
                        <h2>Meet the Quants</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '3rem', maxWidth: '900px', margin: '3rem auto 0' }}>

                        {/* Member 1: Sekhar Sudhamsh */}
                        <div style={{ background: 'var(--color-bg-secondary)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--color-border)' }}>
                            <div style={{
                                width: '160px',
                                height: '160px',
                                borderRadius: '50%',
                                margin: '0 auto 1.5rem',
                                overflow: 'hidden',
                                border: '4px solid var(--color-bg-tertiary)',
                                background: 'var(--color-bg-tertiary)'
                            }}>
                                <img
                                    src="/images/team/Sekhar.jpg"
                                    alt="Sekhar Sudhamsh"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Sekhar+Sudhamsh&background=0D9488&color=fff&size=160';
                                    }}
                                />
                            </div>
                            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>Sekhar Sudhamsh</h3>
                            <p style={{ color: 'var(--color-primary)', fontWeight: '600', marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.05em' }}>CO-FOUNDER</p>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                                Specialist in designing innovative and data-driven quant strategies that empower investors.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                <a href="https://www.linkedin.com/in/sekharsudhamsh/" target="_blank" rel="noreferrer" className="text-muted" style={{ transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Linkedin size={20} /> <span style={{ fontSize: '0.9rem' }}>LinkedIn</span>
                                </a>
                            </div>
                        </div>

                        {/* Member 2: Venkata Manideepak */}
                        <div style={{ background: 'var(--color-bg-secondary)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--color-border)' }}>
                            <div style={{
                                width: '160px',
                                height: '160px',
                                borderRadius: '50%',
                                margin: '0 auto 1.5rem',
                                overflow: 'hidden',
                                border: '4px solid var(--color-bg-tertiary)',
                                background: 'var(--color-bg-tertiary)'
                            }}>
                                <img
                                    src="/images/team/Mani.jpg"
                                    alt="Venkata Manideepak"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Venkata+Manideepak&background=0D9488&color=fff&size=160';
                                    }}
                                />
                            </div>
                            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>Venkata Manideepak</h3>
                            <p style={{ color: 'var(--color-primary)', fontWeight: '600', marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.05em' }}>CO-FOUNDER</p>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                                Building the research and quant frameworks that power FactorLab's systematic portfolios.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                <a href="https://www.linkedin.com/in/venkata-manideepak-mani-2129b715/" target="_blank" rel="noreferrer" className="text-muted" style={{ transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Linkedin size={20} /> <span style={{ fontSize: '0.9rem' }}>LinkedIn</span>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
