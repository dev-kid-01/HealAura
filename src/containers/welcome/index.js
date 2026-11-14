import React, { useState, useEffect } from 'react';
import HeaderBar from "./header";
import ContentBar from "./content";
import FooterBar from "./footer";

export default function WelcomeApp(props) {
    const pathname = props.location ? props.location.pathname : "";
    const isRegisterPath = pathname === "/register";
    const [mode, setMode] = useState(isRegisterPath ? "register" : "signin");

    useEffect(() => {
        if (props.location) {
            if (props.location.pathname === "/register") {
                setMode("register");
            } else if (
                props.location.pathname === "/signin" || 
                props.location.pathname === "/login" || 
                props.location.pathname === "/auth"
            ) {
                setMode("signin");
            }
        }
    }, [props.location]);

    function handleSwitchMode(newMode) {
        setMode(newMode);
        if (props.history) {
            if (newMode === "register") {
                props.history.push("/register");
            } else {
                props.history.push("/signin");
            }
        }
    }

    return (
        <div className="healaura-auth-layout d-flex flex-column min-vh-100">
            <HeaderBar currentMode={mode} onSwitchTab={handleSwitchMode} />
            <ContentBar mode={mode} onSwitchMode={handleSwitchMode} />
            <FooterBar />
        </div>
    );
}
