import React from 'react';
import { Link, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Resume from './pages/Resume';
import Advice from './pages/Advice';
import Login from './pages/Login';
import Register from './pages/Register';
import { useAuth } from './context/AuthContext';
import SavedJobs from './pages/SavedJobs';
import Applications from './pages/Applications';

const App: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">CareerLoop</Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/resume">Resume Builder</Link>
          <Link to="/advice">Career Advice</Link>
          {user && <Link to="/saved">Saved Jobs</Link>}
          {user && <Link to="/applications">Applications</Link>}
        </nav>
        <div className="header-actions">
          {user ? (
            <><span className="user-name">{user.name}</span><button className="button button-ghost" type="button" onClick={() => void logout()}>Sign out</button></>
          ) : (
            <><Link className="button button-ghost" to="/login">Sign in</Link><Link className="button button-primary" to="/register">Create account</Link></>
          )}
        </div>
      </header>

      <main>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/jobs" component={Jobs} />
          <Route path="/resume" component={Resume} />
          <Route path="/advice" component={Advice} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/saved" component={SavedJobs} />
          <Route path="/applications" component={Applications} />
        </Switch>
      </main>
    </div>
  );
};

export default App;
