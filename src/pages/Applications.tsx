import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchApplications } from '../services/api';

interface ApplicationRecord {
  id: string;
  status: string;
  appliedAt: string;
  job: { id: string; title: string; company: string; location: string };
}

const Applications: React.FC = () => {
  const { user, accessToken } = useAuth();
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }
    fetchApplications(accessToken)
      .then(setApplications)
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, [accessToken]);

  if (!user) return <section className="page-section"><div className="status-state">Sign in to track applications. <Link to="/login"> Sign in</Link></div></section>;

  return (
    <section className="page-section">
      <div className="page-heading"><div><p className="eyebrow">Application tracker</p><h1>Your applications</h1></div></div>
      {loading && <div className="status-state">Loading applications...</div>}
      {!loading && applications.length === 0 && <div className="status-state">No applications yet. <Link to="/jobs"> Find a role</Link></div>}
      <div className="application-list">{applications.map((application) => (
        <article className="application-card" key={application.id}>
          <div><h2>{application.job.title}</h2><p>{application.job.company} · {application.job.location}</p></div>
          <span className="application-status">{application.status}</span>
        </article>
      ))}</div>
    </section>
  );
};

export default Applications;
