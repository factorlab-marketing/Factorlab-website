import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Loader2 } from 'lucide-react';
import { fetchMediumPosts, type MediumPost, getFallbackImage } from '../services/medium';

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function BlogPostCard({ post }: { post: MediumPost }) {
    const [imgSrc, setImgSrc] = useState(post.thumbnail || getFallbackImage(post.title));
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setImgSrc(post.thumbnail || getFallbackImage(post.title));
    }, [post]);

    const handleImgError = () => {
        if (!imgError) {
            setImgError(true);
            setImgSrc(getFallbackImage(post.title));
        }
    };

    return (
        <a
            href={post.link}
            target="_blank"
            rel="noreferrer"
            className="blog-card-full"
            style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                transition: 'all 0.3s'
            }}
        >
            <div style={{
                height: '200px',
                borderBottom: '1px solid var(--color-border)',
                overflow: 'hidden',
                background: 'var(--color-bg-secondary)',
                position: 'relative'
            }}>
                <img
                    src={imgSrc}
                    alt={post.title}
                    onError={handleImgError}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                    }}
                />
            </div>

            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                    fontSize: '0.8rem',
                }}>
                    <span style={{
                        color: 'var(--color-primary)',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        background: 'var(--color-bg-tertiary)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '99px'
                    }}>
                        {post.categories[0] || 'Insight'}
                    </span>
                    <span style={{ color: 'var(--color-text-muted)' }}>{formatDate(post.pubDate)}</span>
                </div>

                <h3 style={{
                    marginBottom: '1rem',
                    fontSize: '1.4rem',
                    lineHeight: '1.3',
                    color: 'var(--color-text-main)',
                    flex: '0 0 auto'
                }}>
                    {post.title}
                </h3>

                <p style={{
                    color: 'var(--color-text-muted)',
                    marginBottom: '2rem',
                    lineHeight: '1.6',
                    fontSize: '1rem',
                    flex: 1
                }}>
                    {post.description}
                </p>

                <div className="btn-link" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
                    Read Article <ArrowRight size={18} />
                </div>
            </div>
        </a>
    );
}

export default function Blog() {
    const [posts, setPosts] = useState<MediumPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function loadPosts() {
            try {
                const data = await fetchMediumPosts();
                if (data.length > 0) {
                    setPosts(data);
                } else {
                    setError(true);
                }
            } catch (e) {
                setError(true);
            } finally {
                setLoading(false);
            }
        }
        loadPosts();
    }, []);

    return (
        <div className="section">
            <div className="container">

                <div className="section-header text-center">
                    <span className="badge">FactorLab Insights</span>
                    <h2>Research & Philosophy</h2>
                    <p>Deep dives into quantitative finance, market trends, and investment philosophy.</p>
                </div>

                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                        <Loader2 size={40} className="animate-spin text-primary" />
                    </div>
                ) : error ? (
                    <div className="text-center" style={{ padding: '4rem' }}>
                        <p className="text-muted">Unable to load latest articles at the moment.</p>
                        <a href="https://factorlab.medium.com/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            Visit our Medium Publication <ExternalLink size={16} />
                        </a>
                    </div>
                ) : (
                    <div className="blog-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                        gap: '2.5rem',
                        marginTop: '2rem'
                    }}>
                        {posts.map(post => <BlogPostCard key={post.guid} post={post} />)}
                    </div>
                )}

            </div>
        </div>
    );
}
