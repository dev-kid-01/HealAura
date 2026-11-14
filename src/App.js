import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Loader } from './components/loaders';
import WelcomeApp from "./containers/welcome";

const HomeApp = lazy(() => import("./containers/home"));

export default function App() {
    const session = useSelector(state => state.session);
    
    const isAuthenticated = (session.authToken && session.authToken.length !== 0) ? true : false;
    return (
        <Router>
            <Suspense fallback={<Loader isLoading={true} />}>
                <Switch>
                    <Route exact path={["/auth", "/login", "/signin"]} render={(props) => {
                        if (isAuthenticated) {
                            return <Redirect to="/" />;
                        }
                        return <WelcomeApp {...props} />;
                    }} />
                    <Route exact path="/register" render={(props) => {
                        if (isAuthenticated) {
                            return <Redirect to="/" />;
                        }
                        return <WelcomeApp {...props} />;
                    }} />
                    <Route path="/" render={(props) => {
                        if (!isAuthenticated) {
                            return <Redirect to="/signin" />;
                        }
                        return <HomeApp {...props} />;
                    }} />
                </Switch>
            </Suspense>
        </Router>
    );
}
