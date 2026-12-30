import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';

const popularRoles = ['Frontend Developer', 'Product Designer', 'Data Analyst', 'DevOps Engineer'];

const Home: React.FC = () => {
  const history = useHistory();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const searchJobs = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('keyword', keyword.trim());
    if (location.trim()) params.set('location', location.trim());
    history.push(`/jobs${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Find work that moves you forward</p>
          <h1>Build a career you can be proud of.</h1>
          <p className="hero-copy">Search relevant roles, understand your skill fit, and turn every application into a clear next step.</p>
          <form className="job-search" onSubmit={searchJobs}>
            <label><span>Role or keyword</span><input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Job title, skill, or company" /></label>
            <label><span>Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City or remote" /></label>
            <button className="button search-button" type="submit">Search jobs</button>
          </form>
          <div className="popular-searches"><span>Popular:</span>{popularRoles.map((role) => <button key={role} type="button" onClick={() => setKeyword(role)}>{role}</button>)}</div>
        </div>
        <aside className="match-panel" aria-label="Example job match">
          <div className="match-heading"><span>Career match</span><strong>84%</strong></div>
          <div className="match-chart"><span /></div>
          <h2>Frontend Engineer</h2><p>Fintech · Bengaluru · Remote</p>
          <div className="skill-row"><span>React</span><span>TypeScript</span><span>REST APIs</span></div>
          <div className="gap-row"><span>2 skills to grow</span><strong>Docker · PostgreSQL</strong></div>
        </aside>
      </section>
      <section className="workflow-section">
        <div className="section-heading"><p className="eyebrow">One connected career workspace</p><h2>Everything you need after the search</h2></div>
        <div className="workflow-grid">
          <Link className="workflow-card" to="/jobs"><span className="card-number">01</span><h3>Find the right role</h3><p>Search verified listings with precise filters and clear role details.</p></Link>
          <Link className="workflow-card" to="/resume"><span className="card-number">02</span><h3>Close your skill gaps</h3><p>Compare your experience with requirements and get a focused learning plan.</p></Link>
          <Link className="workflow-card" to="/advice"><span className="card-number">03</span><h3>Prepare to succeed</h3><p>Practice interview topics and improve your resume for each application.</p></Link>
        </div>
      </section>
    </>
  );
};

export default Home;