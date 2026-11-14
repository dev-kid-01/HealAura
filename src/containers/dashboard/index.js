import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Col, FluidContainer, Row } from '../../components/layout.js';
import { WidgetColumns, WidgetRow } from '../../components/widgets.js';

import TitleBar from '../home/titleBar';
import Banner from './widgets/banner';
import RecentMedicationWidget from './widgets/recentMedications';
import RecentPaymentWidget from './widgets/recentPayments';
import TodayAppointmentWidget from './widgets/todaysAppointment';
import { 
    CalendarIcon, StethoscopeIcon, ActivityIcon, ShieldCheckIcon, 
    CheckCircleIcon 
} from '../../components/HealAuraIcons';

function QuickStatsBar({ session }) {
    const isPhysician = Boolean(session.isPhysician);

    return (
        <div className="healaura-stats-grid mb-4">
            <div className="stat-card">
                <div className="stat-icon-wrapper bg-blue-subtle text-primary">
                    <CalendarIcon size={22} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">Appointments</span>
                    <span className="stat-value">Scheduled Today</span>
                    <span className="stat-sub text-success">
                        <CheckCircleIcon size={12} className="mr-1" />
                        Live Synchronized
                    </span>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon-wrapper bg-cyan-subtle text-info">
                    <ActivityIcon size={22} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">Waiting Room</span>
                    <span className="stat-value">Queue Status</span>
                    <Link to="/appointments?view=waiting" className="stat-link text-primary font-weight-bold">
                        Enter Room →
                    </Link>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon-wrapper bg-emerald-subtle text-success">
                    <StethoscopeIcon size={22} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">{isPhysician ? "Clinical Focus" : "Healthcare"}</span>
                    <span className="stat-value">{isPhysician ? (session.specialization || "Physician") : "Active Care"}</span>
                    <span className="stat-sub text-muted">24/7 Digital Care</span>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon-wrapper bg-purple-subtle text-purple">
                    <ShieldCheckIcon size={22} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">Security & Privacy</span>
                    <span className="stat-value">256-Bit SSL</span>
                    <span className="stat-sub text-success">End-to-End Encrypted</span>
                </div>
            </div>
        </div>
    );
}

function HealthcareServicesDirectory({ session }) {
    const isPhysician = Boolean(session.isPhysician);

    return (
        <div className="card healaura-card mb-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h5 className="font-weight-bold text-navy mb-1">
                        {isPhysician ? "Clinical Workstation Services" : "Digital Healthcare Services"}
                    </h5>
                    <p className="text-muted small mb-0">
                        Quick access to HealAura's certified clinical tools and resources.
                    </p>
                </div>
                <Link to={isPhysician ? "/users" : "/appointments?view=new"} className="btn btn-sm btn-outline-primary">
                    View All →
                </Link>
            </div>

            <div className="row g-3">
                <div className="col-12 col-md-4 mb-2 mb-md-0">
                    <div className="service-quick-tile p-3 rounded-lg border">
                        <div className="d-flex align-items-center mb-2">
                            <span className="service-tile-icon mr-2">📅</span>
                            <strong className="text-navy">
                                {isPhysician ? "Manage Schedule" : "Book Consultations"}
                            </strong>
                        </div>
                        <p className="small text-muted mb-2">
                            {isPhysician 
                                ? "Inspect pending consultation requests and manage timetable."
                                : "Schedule high-priority visits with verified medical specialists."}
                        </p>
                        <Link 
                            to={isPhysician ? "/appointments" : "/appointments?view=new"} 
                            className="small font-weight-bold text-primary"
                        >
                            Open Appointments →
                        </Link>
                    </div>
                </div>

                <div className="col-12 col-md-4 mb-2 mb-md-0">
                    <div className="service-quick-tile p-3 rounded-lg border">
                        <div className="d-flex align-items-center mb-2">
                            <span className="service-tile-icon mr-2">💬</span>
                            <strong className="text-navy">Encrypted Tele-Chat</strong>
                        </div>
                        <p className="small text-muted mb-2">
                            Real-time interactive messaging with instant file and report sharing.
                        </p>
                        <Link to="/appointments" className="small font-weight-bold text-primary">
                            Go to Chats →
                        </Link>
                    </div>
                </div>

                <div className="col-12 col-md-4">
                    <div className="service-quick-tile p-3 rounded-lg border">
                        <div className="d-flex align-items-center mb-2">
                            <span className="service-tile-icon mr-2">📋</span>
                            <strong className="text-navy">
                                {isPhysician ? "Patient Profiles" : "My Medical Records"}
                            </strong>
                        </div>
                        <p className="small text-muted mb-2">
                            Comprehensive diagnostic history, laboratory findings, and prescriptions.
                        </p>
                        <Link to={`/users/${session.username}`} className="small font-weight-bold text-primary">
                            View Profile →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function DashBoardApp(props) {
    const session = useSelector(s => s.session);

    return (
        <div className="healaura-dashboard-page pb-5">
            <TitleBar title="Dashboard Overview" />
            <Row className="flex-grow-1">
                <Col className="pt-3 px-3 px-lg-4">
                    <FluidContainer>
                        {/* Hero Welcome Banner */}
                        <WidgetRow>
                            <Col className="px-0">
                                <Banner session={session} />
                            </Col>
                        </WidgetRow>

                        {/* Quick Stats Grid */}
                        <QuickStatsBar session={session} />

                        {/* Healthcare Services Directory */}
                        <HealthcareServicesDirectory session={session} />

                        {/* Existing Appointment, Medication and Payment Widgets */}
                        <WidgetColumns>
                            <TodayAppointmentWidget session={session} />
                            {!session.isPhysician && (
                                <RecentMedicationWidget session={session} />
                            )}
                            <RecentPaymentWidget session={session} />
                        </WidgetColumns>
                    </FluidContainer>
                </Col>
            </Row>
        </div>
    );
}
