import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchSavedJobs, removeSavedJob } from '../services/api';

interface SavedRecord {
  id: string;
  job: { id: string; title: string; company: string; location: string; type: string };
}

const SavedJobs: React.FC = () => {
  const { user, accessToken } = useAuth();
  const [saved, setSaved] = useState<SavedRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    if (!accessToken) return;
    fetchSavedJobs(accessToken).then(setSaved).catch(() => setSaved([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [accessToken]);

  const remove = async (jobId: string) => {
    if (!accessToken) return;
    await removeSavedJob(jobId, accessToken);
    load();
  };

  if (!user) return <section className="page-section"><div className="status-state">Sign in to view saved jobs. <Link to="/login"> Sign in</Link></div></section>;

  return (
    <section className="page-section">
      <div className="page-heading"><div><p className="eyebrow">Your shortlist</p><h1>Saved jobs</h1></div></div>
      {loading && <div className="status-state">Loading saved jobs...</div>}
      {!loading && saved.length === 0 && <div className="status-state">No saved jobs yet. <Link to="/jobs"> Explore roles</Link></div>}
      <div className="job-grid">{saved.map((record) => (
        <article className="job-card" key={record.id}>
          <div className="job-card-top"><span className="company-mark">{record.job.company.charAt(0).toUpperCase()}</span><button type="button" onClick={() => void remove(record.job.id)}>Remove</button></div>
          <h2>{record.job.title}</h2><p className="company-name">{record.job.company}</p><p className="job-location">{record.job.location}</p>
        </article>
      ))}</div>
    </section>
  );
};

export default SavedJobs;
