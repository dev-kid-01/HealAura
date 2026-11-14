import React from 'react';
import { Link } from 'react-router-dom';
import HealAuraLogo from '../../components/HealAuraLogo';

export default function HeaderBar({ onSwitchTab, currentMode = "signin" }) {
    return (
        <header className="healaura-public-header sticky-top py-3 px-3 px-sm-4 px-lg-5">
            <div className="container-fluid d-flex justify-content-between align-items-center">
                {/* Brand Logo & Name */}
                <Link to="/" className="d-flex align-items-center text-decoration-none header-brand-link">
                    <HealAuraLogo size="md" variant="light" />
                </Link>

                {/* Right Navigation & Status Indicator */}
                <div className="d-flex align-items-center">
                    {/* Live Telehealth Status Indicator */}
                    <div className="header-status-badge d-none d-md-flex align-items-center mr-3 mr-lg-4" title="Telehealth Services are Online and Active 24/7">
                        <span className="status-indicator-green" />
                        <span className="status-badge-text">
                            Telehealth Network: <strong>Online</strong>
                        </span>
                    </div>

                    {/* Authentication Nav Pills */}
                    <nav className="auth-nav-toggle" role="tablist" aria-label="Authentication Options">
                        <button
                            type="button"
                            role="tab"
                            className={`nav-tab-pill ${currentMode === 'signin' ? 'active' : ''}`}
                            onClick={() => onSwitchTab('signin')}
                            aria-selected={currentMode === 'signin'}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            role="tab"
                            className={`nav-tab-pill ${currentMode === 'register' ? 'active' : ''}`}
                            onClick={() => onSwitchTab('register')}
                            aria-selected={currentMode === 'register'}
                        >
                            Register
                        </button>
                    </nav>
                </div>
            </div>
        </header>
    );
}
