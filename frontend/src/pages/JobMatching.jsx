import React from "react";

const JobMatching = ({ analysis }) => {

    const jobs = analysis?.top_jobs || [];

    return (
        <section className="dashboard">

            {/* Page Header */}
            <div className="welcome">

                <h1>
                    Job Matching 💼
                </h1>

                <p>
                    AI-powered job recommendations based on your resume.
                </p>

            </div>


            {/* No Analysis */}
            {!analysis && (

                <div className="card">

                    <h2>No Resume Analysis Found</h2>

                    <p>
                        Please analyze your resume first to get personalized
                        job recommendations.
                    </p>

                </div>

            )}


            {/* Job Results */}
            {analysis && (

                <>

                    <div className="card">

                        <h2>🎯 Recommended Jobs</h2>

                        <p>
                            Jobs ranked according to your resume skills.
                        </p>

                    </div>


                    <div className="jobs-container">

                        {jobs.length === 0 ? (

                            <div className="card">

                                <h3>No jobs found</h3>

                                <p>
                                    We couldn't find matching jobs for your resume.
                                </p>

                            </div>

                        ) : (

                            jobs.map((job, index) => (

                                <div className="job-card" key={index}>

                                    <div className="job-header">

                                        <div className="job-title-section">

                                            <h2>
                                                {job.title}
                                            </h2>

                                            <p>
                                                {job.company || "AI Recommended Company"}
                                            </p>

                                        </div>

                                        <div className="match-score">
                                            {job.match_score}%
                                        </div>

                                    </div>


                                    <div className="job-details">

                                        <span>
                                            📍 {job.location || "Remote"}
                                        </span>

                                        <span>
                                            💼 {job.experience || "Entry Level"}
                                        </span>

                                    </div>


                                    {job.skills && (

                                        <div className="job-skills">

                                            <h4>
                                                Required Skills
                                            </h4>

                                            <div className="skill-list">

                                                {job.skills.map((skill, i) => (

                                                    <span key={i}>
                                                        {skill}
                                                    </span>

                                                ))}

                                            </div>

                                        </div>

                                    )}


                                    <button className="apply-btn">

                                        View Job →

                                    </button>

                                </div>

                            ))

                        )}

                    </div>

                </>

            )}

        </section>
    );
};

export default JobMatching;