import React from 'react';

const CareerAdvice: React.FC = () => {
    const adviceArticles = [
        {
            title: "How to Ace Your Job Interview",
            content: "Preparation is key. Research the company, practice common interview questions, and dress appropriately."
        },
        {
            title: "Building a Strong Resume",
            content: "Highlight your achievements, tailor your resume for each job application, and keep it concise."
        },
        {
            title: "Networking Tips for Career Growth",
            content: "Attend industry events, connect with professionals on LinkedIn, and don't hesitate to reach out for informational interviews."
        }
    ];

    return (
        <div>
            <h2>Career Advice</h2>
            <ul>
                {adviceArticles.map((article, index) => (
                    <li key={index}>
                        <h3>{article.title}</h3>
                        <p>{article.content}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CareerAdvice;