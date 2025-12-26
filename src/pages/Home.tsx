import './Home.css';
import { ArrowRight, TrendingUp, Shield, BarChart3, PieChart, Users, BookOpen, CheckCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchMediumPosts, type MediumPost } from '../services/medium';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
};

function LatestBlogs() {
    const [posts, setPosts] = useState<MediumPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMediumPosts().then(data => {
            setPosts(data.slice(0, 3));
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="text-center py-10"><Loader2 className="animate-spin mx-auto text-primary" /></div>;

    return (
        <div className="blog-preview-grid">
            {posts.map(post => (
                <a key={post.guid} href={post.link} target="_blank" rel="noreferrer" className="blog-card" style={{ textDecoration: 'none', display: 'flex' }}>
                    <div className="blog-image-wrapper">
                        <img src={post.thumbnail} alt={post.title} loading="lazy" />
                    </div>
                    <div className="blog-content">
                        <div className="blog-meta-row">
                            <span className="blog-tag">{post.categories[0] || 'Insight'}</span>
                            <span className="blog-date">{new Date(post.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <h4>{post.title}</h4>
                        <p>{post.description}</p>
                        <div className="read-more-link">
                            Read Article <ArrowRight size={14} />
                        </div>
                    </div>
                </a>
            ))}
        </div>
    );
}

export default function Home() {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <motion.div
                        className="hero-content"
                        initial="hidden"
                        animate="visible"
                        variants={stagger}
                    >
                        <motion.div variants={fadeInUp} className="badge">SEBI Registered Research Analyst</motion.div>
                        <motion.h1 variants={fadeInUp}>
                            Building Wealth the <span className="text-primary serif-italic">Scientific Way.</span>
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="hero-description">
                            FactorLab brings institutional-grade quantitative strategies to retail investors.
                            Data-backed. Rules-based. Emotion-free.
                        </motion.p>
                        <motion.div variants={fadeInUp} className="hero-actions">
                            <a href="#offerings" className="btn btn-primary">
                                View Offerings
                            </a>
                            <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn btn-outline">
                                Book a Call
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="visual-card-stack">
                            <div className="visual-card card-1">
                                <div className="card-header">
                                    <TrendingUp size={24} color="var(--color-primary)" />
                                    <span>Momentum Alpha</span>
                                </div>
                                <div className="card-graph"></div>
                                <div className="card-stat">
                                    <span>CAGR</span>
                                    <span className="text-primary">+32.4%</span>
                                </div>
                            </div>
                            <div className="visual-card card-2"></div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Trust Signals */}
            <section className="trust-strip">
                <div className="container">
                    <div className="trust-items">
                        <div className="trust-item">
                            <Shield size={24} className="text-primary" />
                            <span>SEBI Reg: INH000023144</span>
                        </div>
                        <div className="trust-item">
                            <Users size={24} className="text-primary" />
                            <span>Trusted by 10,000+ Investors</span>
                        </div>
                        <div className="trust-item">
                            <BarChart3 size={24} className="text-primary" />
                            <span>100% Quantitative</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Offerings */}
            <section id="offerings" className="section bg-secondary offerings-section">
                <div className="container">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="section-header text-center"
                    >
                        <h2>Our Offerings</h2>
                        <p>Systematic investment solutions for every stage of wealth.</p>
                    </motion.div>

                    <div className="offerings-grid">
                        <div className="offering-card">
                            <div className="icon-wrapper">
                                <PieChart size={32} />
                            </div>
                            <h3>Equity Baskets</h3>
                            <p>Curated portfolios of stocks (Smallcases) based on factors like Momentum, Value, and Quality.</p>
                            <ul className="feature-list">
                                <li><CheckCircle size={16} /> Low cost execution</li>
                                <li><CheckCircle size={16} /> Transparent rebalancing</li>
                                <li><CheckCircle size={16} /> No lock-in period</li>
                            </ul>
                            <a href="https://factorlab.smallcase.com/" target="_blank" rel="noreferrer" className="btn-link">Explore Smallcases <ArrowRight size={16} /></a>
                        </div>

                        <div className="offering-card">
                            <div className="icon-wrapper">
                                <BookOpen size={32} />
                            </div>
                            <h3>Mutual Funds</h3>
                            <p>Scientific selection of mutual funds to build a robust, long-term core portfolio.</p>
                            <ul className="feature-list">
                                <li><CheckCircle size={16} /> Unbiased selection</li>
                                <li><CheckCircle size={16} /> Direct plans only</li>
                                <li><CheckCircle size={16} /> Tax efficient</li>
                            </ul>
                            <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn-link">View Research <ArrowRight size={16} /></a>
                        </div>

                        <div className="offering-card">
                            <div className="icon-wrapper">
                                <Shield size={32} />
                            </div>
                            <h3>PMS / AIF</h3>
                            <p>Exclusive advisory for HNI investors seeking sophisticated, high-alpha strategies.</p>
                            <ul className="feature-list">
                                <li><CheckCircle size={16} /> Personalized portfolio</li>
                                <li><CheckCircle size={16} /> Risk management</li>
                                <li><CheckCircle size={16} /> Dedicated FA</li>
                            </ul>
                            <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn-link">Get Advisory <ArrowRight size={16} /></a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Onboarding Journey */}
            <section className="section onboarding-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>How to get started</h2>
                        <p>Three simple steps to smarter investing.</p>
                    </div>

                    <div className="onboarding-process">
                        <div className="process-step">
                            <div className="step-marker">1</div>
                            <h3>Explore Strategies</h3>
                            <p>Browse our smallcases and research reports to understand our philosophy and methodology.</p>
                        </div>
                        <div className="process-step">
                            <div className="step-marker">2</div>
                            <h3>Free Consultation</h3>
                            <p>Speak to our investment team to map your financial goals to the right vehicle.</p>
                            <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="text-primary font-medium" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                                Book now <ArrowRight size={16} />
                            </a>
                        </div>
                        <div className="process-step">
                            <div className="step-marker">3</div>
                            <h3>Start Investing</h3>
                            <p>Execute trades seamlessly through our partner platforms like Zerodha, Upstox, or Groww.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Insights */}
            <section className="section bg-secondary">
                <div className="container">
                    <div className="flex-row-between" style={{ alignItems: 'flex-end', marginBottom: '3rem' }}>
                        <div>
                            <h2>Latest from the Blog</h2>
                            <p className="text-muted" style={{ marginTop: '0.5rem' }}>Demystifying quantitative finance for everyone.</p>
                        </div>
                        <Link to="/blog" className="btn btn-outline">Read all articles</Link>
                    </div>

                    <LatestBlogs />
                </div>
            </section>
        </div>
    );
}

