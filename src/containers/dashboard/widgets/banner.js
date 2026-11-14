import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PrettyDate } from '../../../components/dates';
import { LgIcon } from '../../../components/icons';
import { Username } from '../../../components/users';
import { CalendarIcon, StethoscopeIcon, UserIcon, ShieldCheckIcon, ActivityIcon } from '../../../components/HealAuraIcons';

function getTimeGreeting() {
    const hours = new Date().getHours();
    if (hours < 12) return "Good morning";
    if (hours < 17) return "Good afternoon";
    return "Good evening";
}

function ServicesAlert(props) {
    const [isLoading, setIsLoading] = useState(true);
    const [count, setCount] = useState(0);

    useEffect(() => {
        async function getCount() {
            try {
                setIsLoading(true);
                const username = Username({ user: props.session });
                const page = 0;
                const limit = 10;

                const response = await fetch(`/api/users/${username}/services?page=${page}&limit=${limit}`, {
                    headers: {
                        'Authorization': `Bearer ${props.session.authToken}`
                    }
                });

                let data = await response.json();
                if (!response.ok) {
                    throw new Error(data.message);
                }

                setCount(data.length);
            } catch (err) {
                console.error(`Failed to get count of services: ${err}`);
            } finally {
                setIsLoading(false);
            }
        }

        getCount();
    }, [props.session]);

    if (isLoading || count > 0) {
        return null;
    }

    return (
        <div className="healaura-alert alert-warning mt-3 p-3 d-flex align-items-center rounded-lg" role="alert">
            <LgIcon className="mr-2 text-warning">warning</LgIcon>
            <div className="flex-grow-1">
                <strong>Attention Doctor:</strong> You have not listed any clinical services yet. 
                Adding services to your profile allows patients to book consultations with you.
            </div>
            <Link to={`/users/${props.session.username}`} className="btn btn-sm btn-warning font-weight-bold ml-3">
                Add Services
            </Link>
        </div>
    );
}

export default function Banner(props) {
    const today = new Date();
    const isPhysician = Boolean(props.session.isPhysician);
    const greeting = getTimeGreeting();
    const displayName = props.session.firstName 
        ? `${props.session.firstName} ${props.session.lastName || ''}`.trim()
        : props.session.username;

    return (
        <div className="healaura-dashboard-hero rounded-xl p-4 p-md-5 mb-4 text-white position-relative overflow-hidden">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center position-relative z-1">
                {/* Left: Greeting & Info */}
                <div className="mb-3 mb-md-0">
                    <div className="d-flex align-items-center mb-2">
                        <span className="badge-role-pill mr-2">
                            {isPhysician ? (
                                <>
                                    <StethoscopeIcon size={14} className="mr-1" />
                                    Licensed Physician
                                </>
                            ) : (
                                <>
                                    <UserIcon size={14} className="mr-1" />
                                    Verified Patient
                                </>
                            )}
                        </span>
                        <span className="badge-encryption-pill d-none d-sm-inline-flex align-items-center">
                            <ShieldCheckIcon size={13} className="mr-1" />
                            256-Bit SSL Encrypted
                        </span>
                    </div>

                    <h1 className="hero-greeting-title mb-1">
                        {greeting}, <span className="text-highlight-cyan">{displayName}</span> 👋
                    </h1>
                    <p className="hero-greeting-sub mb-0 text-blue-100">
                        {isPhysician 
                            ? "Review your patient queue, upcoming appointments, and clinical consultations."
                            : "Track your upcoming consultations, active prescriptions, and medical health records."}
                    </p>
                </div>

                {/* Right: Date Badge & Quick Action */}
                <div className="d-flex flex-column align-items-md-end">
                    <div className="dashboard-date-badge mb-3">
                        <CalendarIcon size={16} className="mr-2 text-blue-200" />
                        <span className="font-weight-500">
                            <PrettyDate date={today} />
                        </span>
                    </div>

                    <div className="dashboard-quick-actions d-flex flex-wrap gap-2">
                        {isPhysician ? (
                            <>
                                <Link to="/appointments?view=waiting" className="btn-hero-action primary">
                                    <ActivityIcon size={16} className="mr-1" />
                                    Waiting Room
                                </Link>
                                <Link to={`/users/${props.session.username}`} className="btn-hero-action secondary">
                                    Profile Settings
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/appointments?view=new" className="btn-hero-action primary">
                                    <CalendarIcon size={16} className="mr-1" />
                                    Book Appointment
                                </Link>
                                <Link to="/users" className="btn-hero-action secondary">
                                    Find Physicians
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* If physician has zero services */}
            {isPhysician && <ServicesAlert session={props.session} />}
        </div>
    );
}
