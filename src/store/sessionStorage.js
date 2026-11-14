

export function loadSession() {
    try {
        let serializedState = sessionStorage.getItem("state");
        if (!serializedState) {
            serializedState = localStorage.getItem("healaura_saved_session");
        }

        if (!serializedState) {
            return undefined;
        }

        return JSON.parse(serializedState);
    } catch (err) {
        console.log(`Failed to load app state from session: ${err}`);
        return undefined;
    }
}


export function saveSession(state) {
    try {
        const serializedState = JSON.stringify(state);
        sessionStorage.setItem("state", serializedState);
        if (state && state.authToken) {
            localStorage.setItem("healaura_saved_session", serializedState);
        } else {
            localStorage.removeItem("healaura_saved_session");
        }
    } catch (err) {
        console.log(`Failed to save app state within session: ${err}`);
    }
}
