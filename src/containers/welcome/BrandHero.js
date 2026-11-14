import React from 'react';
import { CheckCircleIcon } from '../../components/HealAuraIcons';

export default function BrandHero() {
    const highlights = [
        {
            title: "Secure Healthcare Platform",
            desc: "End-to-end encrypted medical workflows ensuring patient confidentiality."
        },
        {
            title: "Virtual Doctor Consultations",
            desc: "Real-time interactive tele-consults with board-certified medical specialists."
        },
        {
            title: "Medical Records Management",
            desc: "Centralized electronic prescriptions, lab diagnostics, and health history."
        },
        {
            title: "Easy Appointment Scheduling",
            desc: "Instant real-time booking with live waiting room queue notifications."
        }
    ];

    return (
        <div className="healaura-brand-hero p-4 p-lg-5 d-flex flex-column justify-content-between h-100 text-white position-relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="hero-glow-1" />
            <div className="hero-glow-2" />

            {/* Top Badge: Telehealth Innovation */}
            <div className="position-relative z-1 mb-2">
                <div className="badge-telehealth">
                    <span className="live-dot" />
                    <span>Next-Generation Telemedicine Platform</span>
                </div>
            </div>

            {/* Center Content & Medical ECG Illustration */}
            <div className="my-auto position-relative z-1 py-3">
                <h1 className="hero-title mb-3">
                    Modern Healthcare, <br />
                    <span className="text-gradient-cyan">Reimagined For You.</span>
                </h1>
                <p className="hero-description text-blue-100 mb-4">
                    Connect with premier certified physicians, schedule instant virtual consultations, and securely manage your medical prescriptions — all in one unified digital experience.
                </p>

                {/* Healthcare Monitor Vector Artwork */}
                <div className="hero-illustration-wrapper my-3">
                    <svg viewBox="0 0 460 210" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-100 hero-svg">
                        <defs>
                            <linearGradient id="cardGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#0F172A" stopOpacity="0.9" />
                            </linearGradient>
                            <linearGradient id="pulseGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#38BDF8" />
                                <stop offset="50%" stopColor="#34D399" />
                                <stop offset="100%" stopColor="#60A5FA" />
                            </linearGradient>
                        </defs>

                        {/* Central Glassmorphic Health Card */}
                        <rect x="45" y="20" width="370" height="170" rx="20" fill="url(#cardGrad1)" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.35" />

                        {/* Grid decorative lines */}
                        <path d="M65 65H395 M65 110H395 M65 155H395" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />

                        {/* ECG Heartbeat Monitor Line */}
                        <path
                            d="M65 110H135L150 70L170 150L190 85L205 125L220 110H305L320 80L335 140L350 110H395"
                            stroke="url(#pulseGlow)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        {/* Vital Indicator Pill Floating Left */}
                        <g transform="translate(65, 35)">
                            <rect width="115" height="30" rx="15" fill="#2563EB" fillOpacity="0.4" stroke="#60A5FA" strokeWidth="1" />
                            <circle cx="15" cy="15" r="5" fill="#10B981" />
                            <text x="28" y="19" fill="#FFFFFF" fontSize="11" fontFamily="'Inter', sans-serif" fontWeight="600">Vital Signs: Active</text>
                        </g>

                        {/* Doctor Online Pill Floating Right */}
                        <g transform="translate(255, 35)">
                            <rect width="140" height="30" rx="15" fill="#0284C7" fillOpacity="0.4" stroke="#38BDF8" strokeWidth="1" />
                            <circle cx="15" cy="15" r="5" fill="#38BDF8" />
                            <text x="28" y="19" fill="#FFFFFF" fontSize="11" fontFamily="'Inter', sans-serif" fontWeight="600">Doctors Online: 24/7</text>
                        </g>

                        {/* Bottom Metric Badges */}
                        <g transform="translate(70, 142)">
                            <circle cx="12" cy="12" r="10" fill="#10B981" fillOpacity="0.2" />
                            <path d="M8 12L11 15L16 9" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <text x="30" y="16" fill="#E2E8F0" fontSize="11" fontFamily="'Inter', sans-serif" fontWeight="500">256-Bit SSL Encrypted</text>
                        </g>

                        <g transform="translate(250, 142)">
                            <circle cx="12" cy="12" r="10" fill="#38BDF8" fillOpacity="0.2" />
                            <path d="M12 7V12L15 14" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
                            <text x="30" y="16" fill="#E2E8F0" fontSize="11" fontFamily="'Inter', sans-serif" fontWeight="500">Instant Tele-Consults</text>
                        </g>
                    </svg>
                </div>

                {/* 4 Feature Highlights Required by Specification */}
                <div className="hero-features mt-4">
                    {highlights.map((item, idx) => (
                        <div key={idx} className="feature-item d-flex align-items-start mb-2">
                            <CheckCircleIcon size={18} className="text-emerald mt-1 flex-shrink-0" />
                            <div className="ml-2">
                                <div className="font-weight-600 text-white" style={{ fontSize: "0.92rem" }}>
                                    {item.title}
                                </div>
                                <div className="text-blue-200" style={{ fontSize: "0.82rem", lineHeight: 1.4 }}>
                                    {item.desc}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Proof Bar */}
            <div className="hero-proof-bar pt-3 border-top border-blue-800 position-relative z-1 mt-3">
                <div className="d-flex justify-content-between align-items-center text-center">
                    <div>
                        <div className="proof-number">50,000+</div>
                        <div className="proof-label">Happy Patients</div>
                    </div>
                    <div className="proof-divider" />
                    <div>
                        <div className="proof-number">4.9 / 5.0</div>
                        <div className="proof-label">Patient Rating</div>
                    </div>
                    <div className="proof-divider" />
                    <div>
                        <div className="proof-number">100%</div>
                        <div className="proof-label">Confidential</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
