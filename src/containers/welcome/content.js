import React from 'react';
import BrandHero from './BrandHero';
import SignInForm from './signInForm';
import RegisterForm from './register';

export default function ContentBar({ mode = "signin", onSwitchMode }) {
    return (
        <main className="healaura-split-wrapper flex-grow-1 d-flex">
            <div className="container-fluid px-0 h-100 d-flex flex-column">
                <div className="row no-gutters flex-grow-1 align-items-stretch">
                    {/* Left Column: Brand Hero & Illustration (Visible on desktop/tablet) */}
                    <div className="col-12 col-lg-6 col-xl-7 d-none d-lg-block brand-hero-column">
                        <BrandHero />
                    </div>

                    {/* Right Column: Clean White Authentication Card */}
                    <div className="col-12 col-lg-6 col-xl-5 d-flex align-items-center justify-content-center p-3 p-sm-4 p-md-5 auth-card-column">
                        <div className={`auth-card-wrapper w-100 ${mode === "register" ? "auth-card-register" : ""}`}>
                            {mode === "signin" ? (
                                <SignInForm onSwitchToRegister={() => onSwitchMode("register")} />
                            ) : (
                                <RegisterForm onSwitchToSignIn={() => onSwitchMode("signin")} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
