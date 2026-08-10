import React from "react";

const JobMatching = ({ analysis }) => {

  // --------------------------------------------------
  // Get jobs from ACTUAL ML analysis
  // --------------------------------------------------

  const jobs =
    Array.isArray(analysis?.top_jobs)
      ? analysis.top_jobs
      : Array.isArray(analysis?.all_jobs)
      ? analysis.all_jobs
      : [];


  // --------------------------------------------------
  // No resume analysis
  // --------------------------------------------------

  if (!analysis) {
    return (
      <div className="job-matching-page">

        <div className="job-matching-header">
          <div>
            <h1>Job Matching 💼</h1>

            <p>
              Find job opportunities that match your
              resume and skills.
            </p>
          </div>
        </div>

        <div className="job-matching-empty">

          <div className="empty-job-icon">
            💼
          </div>

          <h2>
            Analyze Your Resume First
          </h2>

          <p>
            Upload and analyze your resume to discover
            suitable job opportunities.
          </p>

        </div>

      </div>
    );
  }


  // --------------------------------------------------
  // Analysis exists but no jobs returned
  // --------------------------------------------------

  if (jobs.length === 0) {
    return (
      <div className="job-matching-page">

        <div className="job-matching-header">

          <div>
            <h1>Job Matching 💼</h1>

            <p>
              Job opportunities matched to your resume.
            </p>
          </div>

          <span className="ai-match-badge">
            ✨ AI Matching
          </span>

        </div>

        <div className="job-matching-empty">

          <div className="empty-job-icon">
            🔍
          </div>

          <h2>
            No Matching Jobs Found
          </h2>

          <p>
            The current resume analysis did not return
            any matching job opportunities.
          </p>

        </div>

      </div>
    );
  }


  // --------------------------------------------------
  // Helper functions
  // --------------------------------------------------

  const getJobTitle = (job) => {
    return (
      job.job_title ||
      job.title ||
      job.role ||
      job.position ||
      "Job Opportunity"
    );
  };


  const getCompany = (job) => {
    return (
      job.company ||
      job.company_name ||
      job.organization ||
      "Company"
    );
  };


  const getLocation = (job) => {
    return (
      job.location ||
      job.city ||
      "Location not specified"
    );
  };


  const getMatchScore = (job) => {

    const score =
      job.match_score ??
      job.match_percentage ??
      job.score ??
      job.similarity_score ??
      0;

    const numericScore =
      Number(score);

    // If backend returns decimal similarity
    if (
      numericScore > 0 &&
      numericScore <= 1
    ) {
      return Math.round(numericScore * 100);
    }

    return Math.round(numericScore);
  };


  const getMatchedSkills = (job) => {

    if (Array.isArray(job.matched_skills)) {
      return job.matched_skills;
    }

    if (Array.isArray(job.matching_skills)) {
      return job.matching_skills;
    }

    if (Array.isArray(job.skills_matched)) {
      return job.skills_matched;
    }

    return [];
  };


  const getMissingSkills = (job) => {

    if (Array.isArray(job.missing_skills)) {
      return job.missing_skills;
    }

    if (Array.isArray(job.skills_missing)) {
      return job.skills_missing;
    }

    if (Array.isArray(job.required_missing_skills)) {
      return job.required_missing_skills;
    }

    return [];
  };


  const getDescription = (job) => {

    return (
      job.description ||
      job.job_description ||
      job.summary ||
      "This opportunity has been matched based on the skills and experience detected in your resume."
    );
  };


  const formatSkill = (skill) => {

    return String(skill)
      .trim()
      .split(" ")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1)
      )
      .join(" ");
  };


  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <div className="job-matching-page">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="job-matching-header">

        <div>

          <h1>
            Job Matching 💼
          </h1>

          <p>
            Job opportunities matched to your
            resume using AI.
          </p>

        </div>

        <span className="ai-match-badge">
          ✨ AI Matching
        </span>

      </div>


      {/* ==========================================
          SUMMARY
      ========================================== */}

      <div className="job-matching-summary">

        <div className="job-summary-card">

          <div className="job-summary-icon">
            💼
          </div>

          <div>
            <span>
              Jobs Found
            </span>

            <strong>
              {jobs.length}
            </strong>
          </div>

        </div>


        <div className="job-summary-card">

          <div className="job-summary-icon">
            🎯
          </div>

          <div>
            <span>
              Top Match
            </span>

            <strong>
              {Math.max(
                ...jobs.map(getMatchScore)
              )}%
            </strong>
          </div>

        </div>


        <div className="job-summary-card">

          <div className="job-summary-icon">
            🧠
          </div>

          <div>
            <span>
              Resume Skills
            </span>

            <strong>
              {analysis.resume?.skills?.length || 0}
            </strong>
          </div>

        </div>

      </div>


      {/* ==========================================
          JOB LIST
      ========================================== */}

      <div className="job-results-section">

        <div className="job-results-heading">

          <div>
            <h2>
              Recommended Jobs
            </h2>

            <p>
              Based on the skills and information
              detected in your resume.
            </p>
          </div>

          <span className="job-count">
            {jobs.length} opportunities
          </span>

        </div>


        <div className="job-results-list">

          {jobs.map((job, index) => {

            const title =
              getJobTitle(job);

            const company =
              getCompany(job);

            const location =
              getLocation(job);

            const score =
              getMatchScore(job);

            const matchedSkills =
              getMatchedSkills(job);

            const missingSkills =
              getMissingSkills(job);

            const description =
              getDescription(job);


            return (
              <div
                className="job-match-card"
                key={
                  job.id ||
                  job._id ||
                  `${title}-${company}-${index}`
                }
              >

                {/* ==================================
                    CARD TOP
                ================================== */}

                <div className="job-card-top">

                  <div className="job-company-icon">
                    {company
                      .charAt(0)
                      .toUpperCase()}
                  </div>


                  <div className="job-main-info">

                    <h3>
                      {title}
                    </h3>

                    <p className="job-company">
                      {company}
                    </p>

                    <p className="job-location">
                      📍 {location}
                    </p>

                  </div>


                  {/* MATCH SCORE */}

                  <div className="job-match-score">

                    <div
                      className="score-circle"
                      style={{
                        "--score":
                          `${Math.min(
                            Math.max(score, 0),
                            100
                          )}%`,
                      }}
                    >

                      <span>
                        {score}%
                      </span>

                    </div>

                    <small>
                      Match
                    </small>

                  </div>

                </div>


                {/* ==================================
                    DESCRIPTION
                ================================== */}

                <p className="job-description">
                  {description}
                </p>


                {/* ==================================
                    MATCHED SKILLS
                ================================== */}

                {matchedSkills.length > 0 && (

                  <div className="job-skills-block">

                    <h4>
                      Skills You Match
                    </h4>

                    <div className="job-skills">

                      {matchedSkills.map(
                        (skill, skillIndex) => (

                          <span
                            className="job-skill matched"
                            key={skillIndex}
                          >
                            ✓ {formatSkill(skill)}
                          </span>

                        )
                      )}

                    </div>

                  </div>

                )}


                {/* ==================================
                    MISSING SKILLS
                ================================== */}

                {missingSkills.length > 0 && (

                  <div className="job-skills-block">

                    <h4>
                      Skills to Improve
                    </h4>

                    <div className="job-skills">

                      {missingSkills.map(
                        (skill, skillIndex) => (

                          <span
                            className="job-skill missing"
                            key={skillIndex}
                          >
                            + {formatSkill(skill)}
                          </span>

                        )
                      )}

                    </div>

                  </div>

                )}


                {/* ==================================
                    CARD FOOTER
                ================================== */}

                <div className="job-card-footer">

                  <span className="ai-reason">
                    ✨ Matched using your resume
                  </span>

                  {job.url && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apply-job-btn"
                    >
                      Apply Job →
                    </a>
                  )}

                  {!job.url &&
                    job.apply_url && (
                      <a
                        href={job.apply_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apply-job-btn"
                      >
                        Apply Job →
                      </a>
                    )}

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
};

export default JobMatching;