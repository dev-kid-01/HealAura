import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { 
    MailIcon, LockIcon, EyeIcon, EyeOffIcon, AlertCircleIcon, CheckCircleIcon, ArrowLeftIcon 
} from '../../components/HealAuraIcons';

export default function SignInForm({ onSwitchToRegister }) {
    const dispatch = useDispatch();

    const [fields, setFields] = useState({
        username: "",
        password: "",
        rememberMe: true
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Forgot Password Mode
    const [isForgotMode, setIsForgotMode] = useState(false);
    const [forgotIdentity, setForgotIdentity] = useState("");
    const [forgotLoading, setForgotLoading] = useState(false);
    const [forgotSuccess, setForgotSuccess] = useState("");
    const [forgotError, setForgotError] = useState("");

    // Load saved username if rememberMe was previously set
    useEffect(() => {
        try {
            const saved = localStorage.getItem("healaura_remembered_user");
            if (saved) {
                setFields(prev => ({ ...prev, username: saved, rememberMe: true }));
            }
        } catch (e) {}
    }, []);

    function handleChange(e) {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFields(prev => ({
            ...prev,
            [e.target.name]: value
        }));
        if (errorMessage) setErrorMessage("");
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        const cleanUsername = fields.username.trim();
        if (!cleanUsername) {
            setErrorMessage("Please enter your username or registered email address.");
            return;
        }

        if (!fields.password) {
            setErrorMessage("Please enter your account password.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(`/api/auth/signin`, {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: cleanUsername,
                    password: fields.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Invalid username or password. Please verify and try again.");
            }

            setSuccessMessage("Authentication successful! Redirecting to your HealAura dashboard...");

            // If rememberMe is checked, save preference; otherwise remove
            if (fields.rememberMe) {
                try {
                    localStorage.setItem("healaura_remembered_user", cleanUsername);
                } catch (e) {}
            } else {
                try {
                    localStorage.removeItem("healaura_remembered_user");
                } catch (e) {}
            }

            // Dispatch session to Redux store
            setTimeout(() => {
                dispatch({
                    type: "session/set",
                    payload: {
                        ...data
                    }
                });
            }, 500);

        } catch (err) {
            console.error(`Sign in error: ${err}`);
            setErrorMessage(err.message || "Failed to sign in. Please check your credentials.");
        } finally {
            setIsLoading(false);
        }
    }

    async function handleForgotSubmit(e) {
        e.preventDefault();
        setForgotError("");
        setForgotSuccess("");

        const clean = forgotIdentity.trim();
        if (!clean) {
            setForgotError("Please enter your username or email address.");
            return;
        }

        setForgotLoading(true);

        try {
            const res = await fetch(`/api/auth/forgot-password`, {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ identity: clean })
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "Unable to process recovery request.");
            }

            setForgotSuccess(
                data.message || "Password recovery instructions have been dispatched to your contact channel."
            );
        } catch (err) {
            setForgotError(err.message || "Failed to submit recovery request.");
        } finally {
            setForgotLoading(false);
        }
    }

    // Render Forgot Password Screen
    if (isForgotMode) {
        return (
            <div className="auth-form-container">
                <div className="auth-header mb-4">
                    <button
                        type="button"
                        className="btn-link-subtle d-inline-flex align-items-center mb-2"
                        onClick={() => {
                            setIsForgotMode(false);
                            setForgotError("");
                            setForgotSuccess("");
                        }}
                    >
                        <ArrowLeftIcon size={16} className="mr-1" />
                        Back to Sign In
                    </button>
                    <span className="auth-badge">Account Recovery</span>
                    <h2 className="auth-title">Reset Your Password</h2>
                    <p className="auth-subtitle">
                        Enter your username or email address and we'll dispatch password recovery instructions.
                    </p>
                </div>

                {forgotError && (
                    <div className="healaura-alert alert-error mb-3" role="alert">
                        <AlertCircleIcon size={18} className="alert-icon flex-shrink-0" />
                        <span>{forgotError}</span>
                    </div>
                )}

                {forgotSuccess && (
                    <div className="healaura-alert alert-success mb-3" role="alert">
                        <CheckCircleIcon size={18} className="alert-icon flex-shrink-0" />
                        <span>{forgotSuccess}</span>
                    </div>
                )}

                <form onSubmit={handleForgotSubmit} noValidate>
                    <div className="form-group-custom mb-4">
                        <label className="input-label" htmlFor="forgotIdentity">
                            Username or Email Address <span className="text-danger">*</span>
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">
                                <MailIcon size={18} />
                            </span>
                            <input
                                id="forgotIdentity"
                                type="text"
                                name="forgotIdentity"
                                className="input-field"
                                placeholder="e.g. sarah.jenkins or user@healaura.health"
                                value={forgotIdentity}
                                onChange={(e) => setForgotIdentity(e.target.value)}
                                autoFocus
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary-glow w-100"
                        disabled={forgotLoading}
                    >
                        {forgotLoading ? (
                            <span className="d-flex align-items-center justify-content-center">
                                <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                                Sending Instructions...
                            </span>
                        ) : (
                            "Send Recovery Instructions"
                        )}
                    </button>
                </form>

                <div className="auth-footer text-center mt-4 pt-3 border-top">
                    <p className="text-muted mb-0">
                        Remember your password?{" "}
                        <button
                            type="button"
                            className="btn-link-highlight"
                            onClick={() => setIsForgotMode(false)}
                        >
                            Sign In
                        </button>
                    </p>
                </div>
            </div>
        );
    }

    // Default Sign In Card
    return (
        <div className="auth-form-container">
            {/* Header info */}
            <div className="auth-header mb-4">
                <span className="auth-badge">Secure Healthcare Portal</span>
                <h2 className="auth-title">Welcome Back</h2>
                <p className="auth-subtitle">
                    Enter your credentials to securely access your HealAura medical account.
                </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
                <div className="healaura-alert alert-error mb-3" role="alert">
                    <AlertCircleIcon size={18} className="alert-icon flex-shrink-0" />
                    <span>{errorMessage}</span>
                </div>
            )}

            {/* Success Message */}
            {successMessage && (
                <div className="healaura-alert alert-success mb-3" role="alert">
                    <CheckCircleIcon size={18} className="alert-icon flex-shrink-0" />
                    <span>{successMessage}</span>
                </div>
            )}

            {/* Sign In Form */}
            <form onSubmit={handleSubmit} noValidate>
                {/* Username or Email Address field */}
                <div className="form-group-custom mb-3">
                    <label className="input-label" htmlFor="signInUsername">
                        Username or Email Address <span className="text-danger">*</span>
                    </label>
                    <div className="input-with-icon">
                        <span className="input-icon">
                            <MailIcon size={18} />
                        </span>
                        <input
                            id="signInUsername"
                            type="text"
                            name="username"
                            className="input-field"
                            placeholder="e.g. sarah.jenkins or user@healaura.health"
                            value={fields.username}
                            onChange={handleChange}
                            autoComplete="username"
                            autoFocus
                            required
                        />
                    </div>
                </div>

                {/* Password field with toggle & forgot link */}
                <div className="form-group-custom mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                        <label className="input-label mb-0" htmlFor="signInPassword">
                            Password <span className="text-danger">*</span>
                        </label>
                        <button
                            type="button"
                            className="btn-link-subtle"
                            onClick={() => {
                                setIsForgotMode(true);
                                setForgotIdentity(fields.username);
                            }}
                        >
                            Forgot Password?
                        </button>
                    </div>
                    <div className="input-with-icon">
                        <span className="input-icon">
                            <LockIcon size={18} />
                        </span>
                        <input
                            id="signInPassword"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className="input-field has-action"
                            placeholder="Enter your password"
                            value={fields.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                        <button
                            type="button"
                            className="input-action-btn"
                            onClick={() => setShowPassword(!showPassword)}
                            title={showPassword ? "Hide password" : "Show password"}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            tabIndex="-1"
                        >
                            {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                        </button>
                    </div>
                </div>

                {/* Remember Me Checkbox */}
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <label className="custom-checkbox-container">
                        <input
                            type="checkbox"
                            name="rememberMe"
                            checked={fields.rememberMe}
                            onChange={handleChange}
                        />
                        <span className="custom-checkmark" />
                        <span className="checkbox-text">Keep me signed in</span>
                    </label>
                </div>

                {/* Sign In button with loading animation */}
                <button
                    type="submit"
                    className="btn-primary-glow w-100"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <span className="d-flex align-items-center justify-content-center">
                            <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                            Signing In...
                        </span>
                    ) : (
                        "Sign In to HealAura"
                    )}
                </button>
            </form>

            {/* Bottom link to Register */}
            <div className="auth-footer text-center mt-4 pt-3 border-top">
                <p className="text-muted mb-0">
                    New to HealAura?{" "}
                    <button
                        type="button"
                        className="btn-link-highlight"
                        onClick={onSwitchToRegister}
                    >
                        Create an Account
                    </button>
                </p>
            </div>
        </div>
    );
}
