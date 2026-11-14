import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { useExtendClass } from '../../components/hooks';
import { LgIcon, XlIcon } from '../../components/icons';
import { Col, Row, RowDivider } from '../../components/layout';
import { Nav, NavBar, NavBrand } from '../../components/navs';
import HealAuraLogo from '../../components/HealAuraLogo';

function SectionDivider(props) {
    return (
        <RowDivider className="px-1 my-2 sidebar-divider" />
    );
}

function LinkSection(props) {
    return (
        <Row>
            <Col className="my-1 px-0">
                {props.children}
            </Col>
        </Row>
    );
}

function Links(props) {
    return (
        <Nav className="md-links flex-column">
            {props.children}
        </Nav>
    );
}

function Link(props) {
    return (
        <NavLink
            to={props.path}
            exact={props.exact}
            className="nav-link md-link px-3 my-1 d-flex align-items-center"
            activeClassName="active-nav-link"
            onClick={props.handleClick}
        >
            <XlIcon className="px-1 nav-icon">{props.icon}</XlIcon>
            <span className="my-0 pl-2 text-truncate nav-title">{props.title}</span>
            {props.badge && (
                <span className="badge badge-pill badge-primary ml-auto">{props.badge}</span>
            )}
        </NavLink>
    );
}

function TopLinks(props) {
    const links = [];
    links.push({ path: "/", exact: true, title: "Dashboard", icon: "dashboard" });
    links.push({ path: "/appointments?view=waiting", title: "Waiting Room", icon: "queue" });
    links.push({ path: "/appointments", title: "Appointments", icon: "date_range" });

    if (props.session.isPhysician) {
        links.push({ path: "/users", title: "Search Patients", icon: "person_search" });
    } else {
        links.push({ path: "/appointments?view=new", title: "Book Appointment", icon: "post_add" });
        links.push({ path: "/users", title: "Find Physicians", icon: "medical_services" });
    }

    return (
        <Links>
            <div className="sidebar-section-label">MAIN NAVIGATION</div>
            {links.map((link, index) => (
                <Link
                    key={index}
                    path={link.path}
                    exact={link.exact}
                    icon={link.icon}
                    title={link.title}
                    handleClick={props.handleClick}
                />
            ))}
        </Links>
    );
}

function ExtraLinks(props) {
    const links = [];
    links.push({ path: `/users/${props.session.username}`, title: "My Profile", icon: "account_circle" });
    links.push({ path: "/settings", title: "Settings", icon: "tune" });
    links.push({ path: "/help", title: "Help & Support", icon: "support_agent" });
    links.push({ path: "/contact", title: "Contact Us", icon: "chat" });

    return (
        <Links>
            <div className="sidebar-section-label">ACCOUNT & SETTINGS</div>
            {links.map((link, index) => (
                <Link
                    key={index}
                    path={link.path}
                    exact={link.exact}
                    icon={link.icon}
                    title={link.title}
                    handleClick={props.handleClick}
                />
            ))}
        </Links>
    );
}

function DefaultLinks(props) {
    const dispatch = useDispatch();

    async function signOut(e) {
        e.preventDefault();
        try {
            const response = await fetch(`/api/auth/signout`, {
                method: 'GET',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${props.session.authToken}`
                }
            });
        
            let data = await response.json();
            if (!response.ok) {
                throw new Error(data.message);
            }

            dispatch({
                type: "session/reset"
            });
        } catch (err) {
            console.error(`Failed to sign out: ${err}`);
            // Force reset anyway
            dispatch({
                type: "session/reset"
            });
        }
    }

    const links = [];
    links.push({ path: "/signOut", title: "Sign Out", icon: "logout", handleClick: signOut });

    return (
        <Links>
            {links.map((link, index) => (
                <Link
                    key={index}
                    path={link.path}
                    exact={link.exact}
                    icon={link.icon}
                    title={link.title}
                    handleClick={(link.handleClick) ? link.handleClick : props.handleClick}
                />
            ))}
        </Links>
    );
}

function SideBarCloseButton(props) {
    return (
        <button id={props.id} type="button" data-dismiss="modal" aria-label="Close"
            className={useExtendClass("p-2 d-flex align-items-center btn-icon-round", props.className)}>
            <LgIcon>clear</LgIcon>
        </button>
    );
}

export default function SideBar(props) {
    const session = useSelector(s => s.session);

    async function handleClick(e) {
        if (props.handleClick) {
            props.handleClick();
        }
    }

    const initials = (session.firstName ? session.firstName[0] : "H") + 
                     (session.lastName ? session.lastName[0] : "A");

    return (
        <aside id={props.id} className={useExtendClass("healaura-sidebar d-flex flex-column justify-content-between", props.className)}>
            <div>
                {/* Brand Header */}
                <Row className="sidebar-brand-row">
                    <Col className="px-0">
                        <NavBar className="navbar-expand navbar-dark justify-content-between py-2 px-3">
                            <NavBrand isLink={true} url="/" className="p-0">
                                <HealAuraLogo size="sm" variant="dark" />
                            </NavBrand>
                            <SideBarCloseButton 
                                id="sdbarClose01"
                                className="md-btn d-md-none"
                            />
                        </NavBar>
                    </Col>
                </Row>

                {/* Primary Navigation */}
                <LinkSection>
                    <TopLinks
                        session={session}
                        handleClick={handleClick}
                    />
                </LinkSection>

                <SectionDivider />

                {/* Secondary Navigation */}
                <LinkSection>
                    <ExtraLinks
                        session={session}
                        handleClick={handleClick}
                    />
                </LinkSection>
            </div>

            {/* Bottom Section: User Profile Card & Sign Out */}
            <div className="sidebar-bottom-wrapper">
                <SectionDivider />
                
                {/* Mini User Profile Card */}
                <div className="sidebar-user-card p-2 mx-2 mb-2 d-flex align-items-center rounded-lg">
                    <div className="user-avatar-circle mr-2">
                        {initials}
                    </div>
                    <div className="user-details overflow-hidden">
                        <div className="user-name text-truncate font-weight-bold">
                            {session.firstName} {session.lastName}
                        </div>
                        <div className="user-role-badge">
                            {session.isPhysician ? "Certified Physician" : "Verified Patient"}
                        </div>
                    </div>
                </div>

                <LinkSection>
                    <DefaultLinks
                        session={session}
                        handleClick={handleClick}
                    />
                </LinkSection>
            </div>
        </aside>
    );
}

export function ModalSideBar(props) {
    const modalRef = useRef(null);

    async function handleClick(e) {
        const modalCloseButton = document.getElementById("sdbarClose01");
        if (modalCloseButton) {
            modalCloseButton.click();
        }
    }

    return (
        <div ref={modalRef} id={props.id} tabIndex="-1" role="dialog"
            className="md-mdl-sdbar modal fade" aria-hidden="true">
            <div className="modal-dialog h-100 my-0 ml-0 d-flex" role="document">
                <div className="modal-content flex-grow-1">
                    <div className="modal-body p-0 d-flex">
                        <SideBar 
                            className="container-fluid flex-grow-1"
                            handleClick={handleClick}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
