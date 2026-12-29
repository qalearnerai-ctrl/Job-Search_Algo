import React, { useEffect, useState } from 'react';
import { fetchJobListings } from '../services/api';

const JobListings = ({ filter, sort }) => {
    const [jobListings, setJobListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadJobListings = async () => {
            try {
                const jobs = await fetchJobListings();
                setJobListings(jobs);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadJobListings();
    }, []);

    const filteredJobs = jobListings.filter(job => {
        // Implement filtering logic based on the filter prop
        return true; // Placeholder for actual filtering logic
    });

    const sortedJobs = filteredJobs.sort((a, b) => {
        // Implement sorting logic based on the sort prop
        return 0; // Placeholder for actual sorting logic
    });

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h2>Job Listings</h2>
            <ul>
                {sortedJobs.map(job => (
                    <li key={job.id}>
                        <h3>{job.title}</h3>
                        <p>{job.company}</p>
                        <p>{job.location}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default JobListings;