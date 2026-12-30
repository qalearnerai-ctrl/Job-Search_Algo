import React, { useState } from 'react';
import { submitResume } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Resume: React.FC = () => {
  const { user, accessToken } = useAuth();
  const [title, setTitle] = useState('Frontend Engineer');
  const [summary, setSummary] = useState('Product-minded engineer who builds accessible, maintainable web experiences.');
  const [skills, setSkills] = useState('React, TypeScript, Accessibility, REST APIs');
  const [saved, setSaved] = useState(false);

  const saveResume = async () => {
    if (!user || !accessToken) {
      window.location.href = '/login';
      return;
    }
    await submitResume({ title, summary, skills: skills.split(',').map((skill) => skill.trim()).filter(Boolean) }, accessToken);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <section className="page-section resume-page">
      <div className="page-heading"><div><p className="eyebrow">Resume workspace</p><h1>Shape your strongest application</h1></div><button className="button button-primary" type="button" onClick={saveResume}>{saved ? 'Saved' : 'Save resume'}</button></div>
      <div className="resume-workspace">
        <div className="resume-editor">
          <label><span>Target role</span><input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
          <label><span>Professional summary</span><textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={4} /></label>
          <label><span>Skills</span><textarea value={skills} onChange={(event) => setSkills(event.target.value)} rows={3} /></label>
          <label><span>Experience</span><textarea defaultValue="Frontend Engineer · 2022 - Present&#10;Built reusable React components and improved Core Web Vitals." rows={5} /></label>
          <label><span>Education</span><input defaultValue="B.Tech, Computer Science" /></label>
        </div>
        <aside className="resume-preview">
          <div className="resume-paper">
            <p className="resume-name">Alex Morgan</p>
            <p className="resume-role">{title}</p>
            <div className="resume-line" />
            <h2>Profile</h2><p>{summary}</p>
            <h2>Skills</h2><div className="resume-skills">{skills.split(',').map((skill) => skill.trim()).filter(Boolean).map((skill) => <span key={skill}>{skill}</span>)}</div>
            <h2>Experience</h2><p><strong>Frontend Engineer</strong><br />2022 - Present</p><p>Built reusable React components and improved Core Web Vitals.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Resume;