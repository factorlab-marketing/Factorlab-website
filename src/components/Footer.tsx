import './Footer.css';
import { Mail, Phone, MapPin, Linkedin, Twitter, Youtube, FileText, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

// Custom icons for external platforms
const MediumIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.49 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.82 24 12z" />
    </svg>
);

export default function Footer() {
    return (
        <footer className="footer section">
            <div className="container">

                {/* Top Info Grid */}
                <div className="footer-grid main-info">
                    <div className="footer-brand">
                        <img src="/images/logo.png" alt="FactorLab" style={{ height: '48px', marginBottom: '1rem' }} />
                        <p>Building Wealth the Scientific Way.</p>
                        <div className="social-links">
                            <a href="https://twitter.com/factorlab_IN" target="_blank" rel="noreferrer" title="X (Twitter)"><Twitter size={20} /></a>
                            <a href="https://youtube.com/@factorlab_IN" target="_blank" rel="noreferrer" title="YouTube"><Youtube size={20} /></a>
                            <a href="https://medium.com/@factorlab" target="_blank" rel="noreferrer" title="Medium"><MediumIcon size={20} /></a>
                            <a href="https://factorlab.substack.com" target="_blank" rel="noreferrer" title="Substack"><FileText size={20} /></a>
                            <a href="https://www.linkedin.com/company/factor-lab-in/" target="_blank" rel="noreferrer" title="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-contact-details">
                        <h4>FactorLab India Pvt Ltd</h4>
                        <div className="contact-line">
                            <MapPin size={16} className="contact-icon" />
                            <a href="https://maps.app.goo.gl/8c4areX8FUzma4XL8" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                                First Floor, Co Karma, Mahaveer Radiance, Madhapur Jubilee Hills Road No 36, Hyderabad, Telangana 500033
                            </a>
                        </div>
                        <div className="contact-line">
                            <Phone size={16} className="contact-icon" />
                            <a href="tel:+918977794436" style={{ textDecoration: 'none', color: 'inherit' }}>
                                +91 89777 94436
                            </a>
                        </div>
                        <div className="contact-line">
                            <Mail size={16} className="contact-icon" />
                            <a href="mailto:research@factorlab.in" style={{ textDecoration: 'none', color: 'inherit' }}>
                                research@factorlab.in
                            </a>
                        </div>
                        <div className="contact-line" style={{ marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.8 }}>CIN: U66190TS2025PTC196480</div>
                    </div>

                    <div className="footer-links-col">
                        <h4>Policies & Disclosures</h4>
                        <div className="links-list">
                            <Link to="/policies/terms">Terms & Conditions</Link>
                            <Link to="/policies/grievance">Grievance Redressal</Link>
                            <Link to="/policies/disclosure">Disclosure</Link>
                            <Link to="/policies/disclaimer">Disclaimer</Link>
                            <Link to="/policies/privacy">Privacy Policy</Link>
                            <Link to="/policies/odr">Smart ODR</Link>
                        </div>
                    </div>

                    <div className="footer-links-col">
                        <h4>Investor Resources</h4>
                        <div className="links-list">
                            <Link to="/policies/escalation">Escalation Matrix</Link>
                            <Link to="/policies/investor-complaints">Investor Complaints</Link>
                            <Link to="/policies/internal-policy">Internal Policy</Link>
                            <Link to="/policies/aml">AML Policy</Link>
                            <Link to="/policies/investor-charter">Investor Charter</Link>
                        </div>
                    </div>
                </div>

                {/* Regulatory & Officer Details */}
                <div className="legal-details bg-secondary">

                    <div className="legal-block">
                        <h4>SEBI Registered Research Analyst</h4>
                        <p>Registration No: <strong>INH000023144</strong> | Type: Non Individual | Validity: Perpetual</p>
                        <p>BSE Membership ID: <strong>6711</strong></p>

                        <div className="officer-grid">
                            <div className="officer-card">
                                <h5>Principal Officer</h5>
                                <p>Dr G Bharathi</p>
                                <p>+91 9989878509</p>
                                <p className="email">research@factorlab.in</p>
                            </div>
                            <div className="officer-card">
                                <h5>Compliance Officer</h5>
                                <p>K Sekhar Sudhamsh</p>
                                <p>+91 9353173523</p>
                                <p className="email">sudhamsh@factorlab.in</p>
                            </div>
                            <div className="officer-card">
                                <h5>Grievance Officer</h5>
                                <p>Venkata Manideepak</p>
                                <p>+91 8688127091</p>
                                <p className="email">mani@factorlab.in</p>
                            </div>
                        </div>
                    </div>

                    <div className="reg-row">
                        <div className="reg-item">
                            <ShieldCheck size={18} className="text-primary" />
                            <div>
                                <h5>AMFI Registered Mutual Fund Distributor</h5>
                                <p>ARN Code: <strong>330917</strong> | Validity: 09-JUN-2025 To 08-JUN-2028</p>
                            </div>
                        </div>
                        <div className="reg-item">
                            <ShieldCheck size={18} className="text-primary" />
                            <div>
                                <h5>AMFI Registered SIF Distributor</h5>
                                <p>ARN Code: <strong>330917</strong> | Validity: 22-OCT-2025 To 05-OCT-2028</p>
                            </div>
                        </div>
                        <div className="reg-item">
                            <ShieldCheck size={18} className="text-primary" />
                            <div>
                                <h5>APMI Registered PMS Distributor</h5>
                                <p>APRN Code: <strong>APRN07382</strong> | Validity: 23-SEP-2025 To 22-SEP-2028</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Disclaimer */}
                <div className="footer-bottom">
                    <p className="main-disclaimer">
                        Investments in securities market are subject to market risks. Read all the related documents carefully before investing.
                        Registration granted by SEBI, membership of BSE and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
                    </p>
                    <p className="copyright">&copy; {new Date().getFullYear()} FactorLab India Pvt Ltd. All rights reserved.</p>
                </div>

            </div>
        </footer>
    );
}
