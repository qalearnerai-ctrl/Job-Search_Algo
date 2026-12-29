import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div className="home">
            <h1>Welcome to the Job Search Platform</h1>
            <p>Your one-stop solution for finding job opportunities, building your resume, and getting career advice.</p>
            <div className="links">
                <Link to="/jobs">View Job Listings</Link>
                <Link to="/resume">Build Your Resume</Link>
                <Link to="/advice">Get Career Advice</Link>
            </div>
        </div>
    );
};

export default Home;