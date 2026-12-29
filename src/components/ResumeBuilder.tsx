import React, { useState } from 'react';

const ResumeBuilder: React.FC = () => {
    const [resume, setResume] = useState({
        name: '',
        email: '',
        phone: '',
        experience: '',
        education: '',
        skills: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setResume({ ...resume, [name]: value });
    };

    const handleSave = () => {
        // Logic to save the resume
        console.log('Resume saved:', resume);
    };

    const handleExport = () => {
        // Logic to export the resume
        console.log('Resume exported:', resume);
    };

    return (
        <div>
            <h1>Resume Builder</h1>
            <input
                type="text"
                name="name"
                placeholder="Name"
                value={resume.name}
                onChange={handleChange}
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={resume.email}
                onChange={handleChange}
            />
            <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={resume.phone}
                onChange={handleChange}
            />
            <textarea
                name="experience"
                placeholder="Experience"
                value={resume.experience}
                onChange={handleChange}
            />
            <textarea
                name="education"
                placeholder="Education"
                value={resume.education}
                onChange={handleChange}
            />
            <textarea
                name="skills"
                placeholder="Skills"
                value={resume.skills}
                onChange={handleChange}
            />
            <button onClick={handleSave}>Save Resume</button>
            <button onClick={handleExport}>Export Resume</button>
        </div>
    );
};

export default ResumeBuilder;