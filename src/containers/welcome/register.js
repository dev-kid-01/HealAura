import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { 
    MailIcon, LockIcon, UserIcon, PhoneIcon, EyeIcon, EyeOffIcon, 
    AlertCircleIcon, CheckCircleIcon, CalendarIcon, StethoscopeIcon 
} from '../../components/HealAuraIcons';

const MEDICAL_QUALIFICATIONS = [
    "MD - Doctor of Medicine",
    "MBBS - Bachelor of Medicine, Bachelor of Surgery",
    "DO - Doctor of Osteopathic Medicine",
    "MS - Master of Surgery",
    "PhD - Clinical Medicine",
    "NP - Nurse Practitioner",
    "PA - Physician Assistant"
];

const MEDICAL_SPECIALIZATIONS = [
    "General Medicine & Primary Care",
    "Cardiology",
    "Dermatology",
    "Pediatrics",
    "Neurology",
    "Orthopedics",
    "Psychiatry & Mental Health",
    "Endocrinology",
    "Gynecology & Women's Health",
    "Oncology",
    "Gastroenterology",
    "Ophthalmology",
    "Pulmonology",
    "Emergency Medicine"
];

export default function RegisterForm({ onSwitchToSignIn }) {
    const dispatch = useDispatch();

    const [role, setRole] = useState("Patient"); // "Patient" | "Physician"
    const [fields, setFields] = useState({
        firstName: "",
        lastName: "",
        username: "",
        emailId: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
        dob: "1995-01-01",
        gender: "Prefer not to say",
        qualification: MEDICAL_QUALIFICATIONS[0],
        specialization: MEDICAL_SPECIALIZATIONS[0],
        agreeTerms: false
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Calculate dynamic password strength
    function getPasswordStrength(pwd) {
        if (!pwd) return { score: 0, label: "None", color: "#CBD5E1", width: "0%" };
        let score = 0;
        if (pwd.length >= 8) score += 1;
        if (pwd.length >= 12) score += 1;
        if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
        if (/\d/.test(pwd)) score += 1;
        if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

        if (score <= 1) return { score: 1, label: "Weak", color: "#EF4444", width: "25%" };
        if (score === 2) return { score: 2, label: "Fair", color: "#F59E0B", width: "50%" };
        if (score === 3 || score === 4) return { score: 3, label: "Good", color: "#3B82F6", width: "75%" };
        return { score: 5, label: "Strong", color: "#10B981", width: "100%" };
    }

    const passwordStrength = getPasswordStrength(fields.password);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setFields(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errorMessage) setErrorMessage("");
    }

    // Auto-suggest clean username when email is typed
    function handleEmailBlur() {
        if (!fields.username && fields.emailId) {
            const prefix = fields.emailId.split('@')[0].replace(/[^a-zA-Z0-9.]/g, '');
            if (prefix) {
                setFields(prev => ({ ...prev, username: prefix.toLowerCase() }));
            }
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        // Validation
        if (!fields.firstName.trim() || !fields.lastName.trim()) {
            setErrorMessage("Please provide both your first name and last name.");
            return;
        }

        if (!fields.username.trim()) {
            setErrorMessage("Please choose a unique username.");
            return;
        }

        if (!/^[a-zA-Z0-9.]+$/.test(fields.username.trim())) {
            setErrorMessage("Username must contain only alphanumeric characters and periods.");
            return;
        }

        if (!fields.emailId.trim()) {
            setErrorMessage("Please enter your email address.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.emailId.trim())) {
            setErrorMessage("Please provide a valid email address (e.g. user@domain.com).");
            return;
        }

        if (fields.phoneNumber && !/^[\d\s()+-]{7,20}$/.test(fields.phoneNumber.trim())) {
            setErrorMessage("Please provide a valid phone number (e.g. +1 555-0123).");
            return;
        }

        if (!fields.password) {
            setErrorMessage("Please create a secure password.");
            return;
        }

        if (fields.password.length < 8 || fields.password.length > 30) {
            setErrorMessage("Password must be between 8 and 30 characters in length.");
            return;
        }

        if (fields.password !== fields.confirmPassword) {
            setErrorMessage("Passwords do not match. Please verify your password confirmation.");
            return;
        }

        if (!fields.agreeTerms) {
            setErrorMessage("You must agree to the HealAura Terms of Service and Privacy Policy to proceed.");
            return;
        }

        setIsLoading(true);

        try {
            const isPhysician = role === "Physician";
            const dobDate = fields.dob ? new Date(fields.dob) : new Date(1995, 0, 1);
            const cleanUsername = fields.username.trim().toLowerCase();

            // 1. Submit Registration API
            const regResponse = await fetch(`/api/auth/register`, {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: cleanUsername,
                    password: fields.password,
                    firstName: fields.firstName.trim(),
                    lastName: fields.lastName.trim(),
                    isPhysician: isPhysician,
                    dob: dobDate,
                    gender: fields.gender === "Prefer not to say" ? "Other" : (fields.gender || "Other"),
                    emailId: fields.emailId.trim(),
                    phoneNumber: fields.phoneNumber.trim(),
                    qualification: isPhysician ? fields.qualification : "",
                    specialization: isPhysician ? fields.specialization : ""
                })
            });

            const regData = await regResponse.json();

            if (!regResponse.ok) {
                throw new Error(regData.message || regData.error || "Failed to create account.");
            }

            // 2. Immediately authenticate with new credentials
            const signInResponse = await fetch(`/api/auth/signin`, {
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

            const signInData = await signInResponse.json();

            if (!signInResponse.ok) {
                throw new Error(signInData.message || "Account created, but sign in failed. Please log in manually.");
            }

            setSuccessMessage("Account created successfully! Welcome to HealAura. Redirecting to your dashboard...");

            setTimeout(() => {
                dispatch({
                    type: "session/set",
                    payload: {
                        ...signInData
                    }
                });
            }, 600);

        } catch (err) {
            console.error(`Registration error: ${err}`);
            setErrorMessage(err.message || "An error occurred during registration. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="auth-form-container">
            {/* Header info */}
            <div className="auth-header mb-3">
                <span className="auth-badge">Account Creation</span>
                <h2 className="auth-title">Create Your HealAura Account</h2>
                <p className="auth-subtitle">
                    Register to experience modern, secure telemedicine and digital health services.
                </p>
            </div>

            {/* Account Type / Role Selector */}
            <div className="role-selector-wrapper mb-3" role="tablist" aria-label="Select Account Type">
                <button
                    type="button"
                    className={`role-tab-btn ${role === "Patient" ? "active" : ""}`}
                    onClick={() => setRole("Patient")}
                    role="tab"
                    aria-selected={role === "Patient"}
                >
                    <UserIcon size={16} className="mr-2" />
                    <span>Patient Account</span>
                </button>
                <button
                    type="button"
                    className={`role-tab-btn ${role === "Physician" ? "active" : ""}`}
                    onClick={() => setRole("Physician")}
                    role="tab"
                    aria-selected={role === "Physician"}
                >
                    <StethoscopeIcon size={16} className="mr-2" />
                    <span>Physician Practice</span>
                </button>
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

            <form onSubmit={handleSubmit} noValidate>
                {/* Full Name Fields */}
                <div className="form-row mb-2">
                    <div className="col-12 col-sm-6 form-group-custom mb-2 mb-sm-0">
                        <label className="input-label" htmlFor="regFirstName">
                            First Name <span className="text-danger">*</span>
                        </label>
                        <input
                            id="regFirstName"
                            type="text"
                            name="firstName"
                            className="input-field"
                            placeholder="e.g. Sarah"
                            value={fields.firstName}
                            onChange={handleChange}
                            autoComplete="given-name"
                            required
                        />
                    </div>
                    <div className="col-12 col-sm-6 form-group-custom">
                        <label className="input-label" htmlFor="regLastName">
                            Last Name <span className="text-danger">*</span>
                        </label>
                        <input
                            id="regLastName"
                            type="text"
                            name="lastName"
                            className="input-field"
                            placeholder="e.g. Jenkins"
                            value={fields.lastName}
                            onChange={handleChange}
                            autoComplete="family-name"
                            required
                        />
                    </div>
                </div>

                {/* Email Address & Phone Number */}
                <div className="form-row mb-2">
                    <div className="col-12 col-sm-6 form-group-custom mb-2 mb-sm-0">
                        <label className="input-label" htmlFor="regEmail">
                            Email Address <span className="text-danger">*</span>
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">
                                <MailIcon size={16} />
                            </span>
                            <input
                                id="regEmail"
                                type="email"
                                name="emailId"
                                className="input-field"
                                placeholder="name@domain.com"
                                value={fields.emailId}
                                onChange={handleChange}
                                onBlur={handleEmailBlur}
                                autoComplete="email"
                                required
                            />
                        </div>
                    </div>
                    <div className="col-12 col-sm-6 form-group-custom">
                        <label className="input-label" htmlFor="regPhone">
                            Phone Number <span className="text-danger">*</span>
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">
                                <PhoneIcon size={16} />
                            </span>
                            <input
                                id="regPhone"
                                type="tel"
                                name="phoneNumber"
                                className="input-field"
                                placeholder="+1 (555) 012-3456"
                                value={fields.phoneNumber}
                                onChange={handleChange}
                                autoComplete="tel"
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Username */}
                <div className="form-group-custom mb-2">
                    <label className="input-label" htmlFor="regUsername">
                        Username <span className="text-danger">*</span>
                    </label>
                    <div className="input-with-icon">
                        <span className="input-icon">
                            <UserIcon size={16} />
                        </span>
                        <input
                            id="regUsername"
                            type="text"
                            name="username"
                            className="input-field"
                            placeholder="Choose unique username (e.g. sarah.jenkins)"
                            value={fields.username}
                            onChange={handleChange}
                            autoComplete="username"
                            required
                        />
                    </div>
                    <small className="form-hint">Used for sign in. Letters, numbers, and periods only.</small>
                </div>

                {/* Password & Confirm Password */}
                <div className="form-row mb-2">
                    <div className="col-12 col-sm-6 form-group-custom mb-2 mb-sm-0">
                        <label className="input-label" htmlFor="regPassword">
                            Password <span className="text-danger">*</span>
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">
                                <LockIcon size={16} />
                            </span>
                            <input
                                id="regPassword"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className="input-field has-action"
                                placeholder="8+ characters"
                                value={fields.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                minLength="8"
                                maxLength="30"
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
                                {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                            </button>
                        </div>
                    </div>
                    <div className="col-12 col-sm-6 form-group-custom">
                        <label className="input-label" htmlFor="regConfirmPassword">
                            Confirm Password <span className="text-danger">*</span>
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">
                                <LockIcon size={16} />
                            </span>
                            <input
                                id="regConfirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                className="input-field has-action"
                                placeholder="Re-enter password"
                                value={fields.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                            />
                            <button
                                type="button"
                                className="input-action-btn"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                title={showConfirmPassword ? "Hide password" : "Show password"}
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                tabIndex="-1"
                            >
                                {showConfirmPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Password Strength Indicator */}
                {fields.password && (
                    <div className="password-strength-box mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="strength-caption">Password Strength:</span>
                            <span className="strength-label" style={{ color: passwordStrength.color, fontWeight: 600 }}>
                                {passwordStrength.label}
                            </span>
                        </div>
                        <div className="strength-bar-track">
                            <div 
                                className="strength-bar-fill" 
                                style={{ width: passwordStrength.width, backgroundColor: passwordStrength.color }}
                            />
                        </div>
                    </div>
                )}

                {/* Date of Birth & Gender */}
                <div className="form-row mb-2">
                    <div className="col-12 col-sm-6 form-group-custom mb-2 mb-sm-0">
                        <label className="input-label" htmlFor="regDob">
                            Date of Birth <span className="text-danger">*</span>
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">
                                <CalendarIcon size={16} />
                            </span>
                            <input
                                id="regDob"
                                type="date"
                                name="dob"
                                className="input-field"
                                value={fields.dob}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="col-12 col-sm-6 form-group-custom">
                        <label className="input-label" htmlFor="regGender">
                            Gender
                        </label>
                        <select
                            id="regGender"
                            name="gender"
                            className="input-field select-field"
                            value={fields.gender}
                            onChange={handleChange}
                        >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                    </div>
                </div>

                {/* Physician specifics if role === Physician */}
                {role === "Physician" && (
                    <div className="physician-fields-box p-3 mb-3">
                        <div className="d-flex align-items-center mb-2 text-primary font-weight-bold">
                            <StethoscopeIcon size={18} className="mr-1" />
                            <span>Clinical Credentials & Specialization</span>
                        </div>
                        <div className="form-group-custom mb-2">
                            <label className="input-label" htmlFor="regQual">
                                Medical Degree / Qualification
                            </label>
                            <select
                                id="regQual"
                                name="qualification"
                                className="input-field select-field"
                                value={fields.qualification}
                                onChange={handleChange}
                            >
                                {MEDICAL_QUALIFICATIONS.map((q, idx) => (
                                    <option key={idx} value={q}>{q}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group-custom">
                            <label className="input-label" htmlFor="regSpec">
                                Medical Specialization
                            </label>
                            <select
                                id="regSpec"
                                name="specialization"
                                className="input-field select-field"
                                value={fields.specialization}
                                onChange={handleChange}
                            >
                                {MEDICAL_SPECIALIZATIONS.map((s, idx) => (
                                    <option key={idx} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}

                {/* Terms and conditions checkbox */}
                <div className="mb-3 mt-2">
                    <label className="custom-checkbox-container">
                        <input
                            type="checkbox"
                            name="agreeTerms"
                            checked={fields.agreeTerms}
                            onChange={handleChange}
                            required
                        />
                        <span className="custom-checkmark" />
                        <span className="checkbox-text">
                            I agree to the <a href="#terms" onClick={(e) => e.preventDefault()} className="text-primary font-weight-bold">Terms and Conditions</a> and <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-primary font-weight-bold">Privacy Policy</a>.
                        </span>
                    </label>
                </div>

                {/* Create Account Submit button */}
                <button
                    type="submit"
                    className="btn-primary-glow w-100"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <span className="d-flex align-items-center justify-content-center">
                            <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                            Creating Your HealAura Account...
                        </span>
                    ) : (
                        `Create Account`
                    )}
                </button>
            </form>

            {/* Bottom link to Sign In */}
            <div className="auth-footer text-center mt-3 pt-3 border-top">
                <p className="text-muted mb-0">
                    Already have an account?{" "}
                    <button
                        type="button"
                        className="btn-link-highlight"
                        onClick={onSwitchToSignIn}
                    >
                        Sign In
                    </button>
                </p>
            </div>
        </div>
    );
}
