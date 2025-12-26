import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    return (
        <div className="section">
            <div className="container">

                <div className="contact-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '6rem' }}>

                    {/* Info Side */}
                    <div>
                        <span className="badge">Get in Touch</span>
                        <h1 style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>Let's talk about your wealth.</h1>
                        <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
                            Have questions about our strategies? Want to discuss a custom mandate? We are here to help.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: '48px', height: '48px', background: 'var(--color-bg-tertiary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Mail size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h5 style={{ marginBottom: '0.25rem' }}>Email Us</h5>
                                    <p style={{ color: 'var(--color-text-muted)' }}>research@factorlab.in</p>
                                    <p style={{ color: 'var(--color-text-muted)' }}>hello@factorlab.in</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: '48px', height: '48px', background: 'var(--color-bg-tertiary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Phone size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h5 style={{ marginBottom: '0.25rem' }}>Call Us</h5>
                                    <p style={{ color: 'var(--color-text-muted)' }}>+91 93531 73523</p>
                                    <p style={{ color: 'var(--color-text-muted)' }}>Mon-Fri from 9am to 6pm</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ width: '48px', height: '48px', background: 'var(--color-bg-tertiary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <MapPin size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h5 style={{ marginBottom: '0.25rem' }}>Visit Us</h5>
                                    <p style={{ color: 'var(--color-text-muted)' }}>
                                        First Floor, Co Karma, Mahaveer Radiance,<br />
                                        Madhapur Jubilee Hills Road No 36,<br />
                                        Hyderabad, Telangana 500033
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div style={{ background: 'var(--color-bg-card)', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--color-border)' }}>
                        <h3 style={{ marginBottom: '2rem' }}>Send us a message</h3>
                        <form style={{ display: 'grid', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>First Name</label>
                                    <input type="text" placeholder="John" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text-main)' }} />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Last Name</label>
                                    <input type="text" placeholder="Doe" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text-main)' }} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Email Address</label>
                                <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text-main)' }} />
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Message</label>
                                <textarea rows={4} placeholder="How can we help you?" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text-main)', fontFamily: 'inherit' }}></textarea>
                            </div>

                            <button type="button" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: '1rem' }}>
                                Send Message <Send size={18} style={{ marginLeft: '0.5rem' }} />
                            </button>
                        </form>
                    </div>

                </div>

            </div>
        </div>
    );
}
