import React from 'react';
import HealAuraLogo from '../../components/HealAuraLogo';
import { ShieldCheckIcon } from '../../components/HealAuraIcons';

export default function FooterBar() {
    return (
        <footer className="healaura-public-footer py-4 px-3 px-sm-4 px-lg-5">
            <div className="container-fluid">
                <div className="row align-items-center justify-content-between gy-3">
                    {/* Brand & Tagline */}
                    <div className="col-12 col-md-5 d-flex flex-column flex-sm-row align-items-center mb-3 mb-md-0 text-center text-sm-left">
                        <HealAuraLogo size="sm" variant="light" />
                        <span className="footer-tagline-text ml-sm-3 mt-2 mt-sm-0 text-muted">
                            "Your Health. Our Priority."
                        </span>
                    </div>

                    {/* Navigation Links & Verified Trust Badge */}
                    <div className="col-12 col-md-7 d-flex flex-wrap align-items-center justify-content-center justify-content-md-end">
                        <ul className="footer-nav-list mb-0 d-flex flex-wrap align-items-center justify-content-center">
                            <li>
                                <a href="#privacy" onClick={(e) => e.preventDefault()} className="footer-nav-link">
                                    Privacy Policy
                                </a>
                            </li>
                            <li className="footer-separator">•</li>
                            <li>
                                <a href="#terms" onClick={(e) => e.preventDefault()} className="footer-nav-link">
                                    Terms and Conditions
                                </a>
                            </li>
                            <li className="footer-separator">•</li>
                            <li>
                                <a href="#contact" onClick={(e) => e.preventDefault()} className="footer-nav-link">
                                    Contact Us
                                </a>
                            </li>
                            <li className="footer-separator">•</li>
                            <li>
                                <span className="footer-security-badge d-inline-flex align-items-center">
                                    <ShieldCheckIcon size={14} className="mr-1 text-primary" />
                                    256-Bit SSL Encrypted
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="row mt-3 pt-3 border-top">
                    <div className="col-12 text-center">
                        <p className="copyright-notice mb-0 text-muted small">
                            Copyright © 2026 HealAura. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
