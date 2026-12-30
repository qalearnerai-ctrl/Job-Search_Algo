import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchJobListings, JobListing, saveJob, applyToJob } from '../services/api';
import { useAuth } from '../context/AuthContext';

const typeLabels: Record<string, string> = {
  FULL_TIME: 'Full time', PART_TIME: 'Part time', CONTRACT: 'Contract', INTERNSHIP: 'Internship', TEMPORARY: 'Temporary'
};

const Jobs: React.FC = () => {
  const location = useLocation();
  const { user, accessToken } = useAuth();
  const initialParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const [keyword, setKeyword] = useState(initialParams.get('keyword') || '');
  const [locationQuery, setLocationQuery] = useState(initialParams.get('location') || '');
  const [jobType, setJobType] = useState(initialParams.get('type') || '');
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const params: Record<string, string> = {};
      if (keyword.trim()) params.keyword = keyword.trim();
      if (locationQuery.trim()) params.location = locationQuery.trim();
      if (jobType) params.type = jobType;
      setJobs((await fetchJobListings(params)).items);
    } catch (_error) {
      setError('The job service is unavailable. Start the backend and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadJobs(); }, []);

  const save = async (jobId: string) => {
    if (!user || !accessToken) {
      window.location.href = '/login';
      return;
    }
    await saveJob(jobId, accessToken);
  };

  const apply = async (jobId: string) => {
    if (!user || !accessToken) {
      window.location.href = '/login';
      return;
    }
    await applyToJob(jobId, accessToken);
  };

  return (
    <section className="page-section jobs-page">
      <div className="page-heading"><div><p className="eyebrow">Explore opportunities</p><h1>Find your next role</h1></div><strong>{loading ? 'Searching...' : `${jobs.length} roles`}</strong></div>
      <form className="filter-bar" onSubmit={(event) => { event.preventDefault(); loadJobs(); }}>
        <label><span>Keyword</span><input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Title or skill" /></label>
        <label><span>Location</span><input value={locationQuery} onChange={(event) => setLocationQuery(event.target.value)} placeholder="City or remote" /></label>
        <label><span>Job type</span><select value={jobType} onChange={(event) => setJobType(event.target.value)}><option value="">All types</option><option value="FULL_TIME">Full time</option><option value="PART_TIME">Part time</option><option value="CONTRACT">Contract</option><option value="INTERNSHIP">Internship</option><option value="TEMPORARY">Temporary</option></select></label>
        <button className="button search-button" type="submit">Search</button>
      </form>
      {loading && <div className="status-state">Loading relevant roles...</div>}
      {!loading && error && <div className="status-state error-state">{error}</div>}
      {!loading && !error && jobs.length === 0 && <div className="status-state">No roles match these filters.</div>}
      <div className="job-grid">
        {jobs.map((job) => (
          <article className="job-card" key={job.id}>
            <div className="job-card-top"><span className="company-mark">{job.company.charAt(0).toUpperCase()}</span><button type="button" aria-label={`Save ${job.title}`} onClick={() => void save(job.id)}>Save</button></div>
            <h2>{job.title}</h2><p className="company-name">{job.company}</p><p className="job-location">{job.location} · {typeLabels[job.type]}</p>
            <p className="job-summary">{job.description}</p>
            <div className="job-card-footer"><span>{job.salaryMin ? `$${job.salaryMin.toLocaleString()}+` : 'Salary not listed'}</span><button type="button" onClick={() => void apply(job.id)}>Apply</button></div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Jobs;