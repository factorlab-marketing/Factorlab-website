import { ArrowRight, BarChart2, TrendingUp, Shield, CheckCircle } from 'lucide-react';

export default function Offerings() {
    return (
        <div className="section">
            <div className="container">

                {/* Header */}
                <div className="section-header text-center" style={{ marginBottom: '4rem' }}>
                    <span className="badge">Our Expertise</span>
                    <h2>Investment Solutions</h2>
                    <p>Whether you are starting small or managing significant wealth, we have a data-driven strategy for you.</p>
                </div>

                {/* Smallcases */}
                <div className="offering-detail-section" style={{ marginBottom: '6rem' }}>
                    <div className="home-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h3>Equity Baskets (Smallcase)</h3>
                            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                                Curated portfolios of stocks based on quantitative models. Perfect for retail investors looking for professional grade research without the high ticket size.
                            </p>
                            <ul className="feature-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Rules-based rebalancing</span></li>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Transparent methodology</span></li>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Low cost, direct execution</span></li>
                            </ul>
                            <button className="btn btn-primary">Connect Broker & Invest <ArrowRight size={18} /></button>
                        </div>
                        <div className="visual-block" style={{ background: 'var(--color-bg-tertiary)', height: '300px', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BarChart2 size={64} style={{ opacity: 0.2 }} />
                        </div>
                    </div>
                </div>

                {/* Mutual Funds */}
                <div className="offering-detail-section" style={{ marginBottom: '6rem' }}>
                    <div className="home-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', direction: 'rtl' }}>
                        <div style={{ direction: 'ltr' }}>
                            <h3>Mutual Fund Research</h3>
                            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                                We analyze thousands of schemes to find the ones that truly deliver alpha. Not just 5-star ratings, but deep attribution analysis.
                            </p>
                            <ul className="feature-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Unbiased selection</span></li>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Detailed portfolio overlap check</span></li>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Risk-adjusted return focus</span></li>
                            </ul>
                            <button className="btn btn-primary">View Top Picks <ArrowRight size={18} /></button>
                        </div>
                        <div className="visual-block" style={{ background: 'var(--color-bg-tertiary)', height: '300px', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TrendingUp size={64} style={{ opacity: 0.2 }} />
                        </div>
                    </div>
                </div>

                {/* PMS / AIF */}
                <div className="offering-detail-section" style={{ marginBottom: '6rem' }}>
                    <div className="home-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h3>PMS & AIF Advisory</h3>
                            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                                Bespoke investment solutions for HNI/UHNI clients. Access exclusive strategies and personalized portfolio construction.
                            </p>
                            <ul className="feature-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Personalized Wealth Strategy</span></li>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Access to premier fund managers</span></li>
                                <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}><CheckCircle size={20} className="text-primary" /> <span>Comprehensive tax planning</span></li>
                            </ul>
                            <button className="btn btn-primary">Schedule Consultation <ArrowRight size={18} /></button>
                        </div>
                        <div className="visual-block" style={{ background: 'var(--color-bg-tertiary)', height: '300px', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Shield size={64} style={{ opacity: 0.2 }} />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
