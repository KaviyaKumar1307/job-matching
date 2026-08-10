import React from "react";

const SkillGap = ({ analysis }) => {
  // No resume analysis yet
  if (!analysis) {
    return (
      <section className="dashboard skill-gap-page">
        <div className="skill-gap-header">
          <h1>Skill Gap 🎯</h1>
          <p>
            Identify the skills you need to improve for your target jobs.
          </p>
        </div>

        <div className="skill-gap-empty">
          <div className="skill-gap-empty-icon">🧠</div>

          <h2>No Skill Gap Analysis Yet</h2>

          <p>
            Upload and analyze your resume first to see your personalized
            skill gaps.
          </p>
        </div>
      </section>
    );
  }

  // -----------------------------------------
  // Skills detected from resume
  // -----------------------------------------

  const resumeSkills = analysis.resume?.skills || [];

  // -----------------------------------------
  // Collect skills required by actual jobs
  // -----------------------------------------

  const requiredSkills = [];

  (analysis.all_jobs || []).forEach((job) => {
    if (Array.isArray(job.required_skills)) {
      job.required_skills.forEach((skill) => {
        requiredSkills.push(skill);
      });
    }

    if (Array.isArray(job.skills)) {
      job.skills.forEach((skill) => {
        requiredSkills.push(skill);
      }
  )}

    if (Array.isArray(job.matched_skills)) {
      job.matched_skills.forEach((skill) => {
        requiredSkills.push(skill);
      });
    }
  });

  // Remove duplicates
  const uniqueRequiredSkills = [
    ...new Set(
      requiredSkills.map((skill) =>
        String(skill).trim().toLowerCase()
      )
    ),
  ];

  const normalizedResumeSkills = resumeSkills.map((skill) =>
    String(skill).trim().toLowerCase()
  );

  // -----------------------------------------
  // Skills already present in resume
  // -----------------------------------------

  const matchedSkills = uniqueRequiredSkills.filter((skill) =>
    normalizedResumeSkills.includes(skill)
  );

  // -----------------------------------------
  // Missing skills
  // -----------------------------------------

  const missingSkills = uniqueRequiredSkills.filter(
    (skill) => !normalizedResumeSkills.includes(skill)
  );

  // -----------------------------------------
  // Calculate skill coverage
  // -----------------------------------------

  const skillCoverage =
    uniqueRequiredSkills.length > 0
      ? Math.round(
          (matchedSkills.length / uniqueRequiredSkills.length) * 100
        )
      : 0;

  return (
    <section className="dashboard skill-gap-page">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="skill-gap-header">
        <div>
          <h1>Skill Gap 🎯</h1>

          <p>
            Identify the skills you need to improve for your target jobs.
          </p>
        </div>

        <div className="skill-gap-status">
          AI Analysis
        </div>
      </div>


      {/* =====================================
          SUMMARY CARDS
      ===================================== */}

      <div className="skill-gap-stats">

        <div className="skill-gap-stat-card">
          <div className="skill-stat-icon purple">
            🧠
          </div>

          <div>
            <span>Your Skills</span>
            <strong>{resumeSkills.length}</strong>
            <small>Skills detected in resume</small>
          </div>
        </div>


        <div className="skill-gap-stat-card">
          <div className="skill-stat-icon green">
            ✓
          </div>

          <div>
            <span>Matched Skills</span>
            <strong>{matchedSkills.length}</strong>
            <small>Skills matching job requirements</small>
          </div>
        </div>


        <div className="skill-gap-stat-card">
          <div className="skill-stat-icon orange">
            ⚠
          </div>

          <div>
            <span>Skills to Learn</span>
            <strong>{missingSkills.length}</strong>
            <small>Skills missing from your resume</small>
          </div>
        </div>


        <div className="skill-gap-stat-card">
          <div className="skill-stat-icon blue">
            📊
          </div>

          <div>
            <span>Skill Coverage</span>
            <strong>{skillCoverage}%</strong>
            <small>Coverage of required skills</small>
          </div>
        </div>

      </div>


      {/* =====================================
          SKILL COVERAGE
      ===================================== */}

      <div className="skill-gap-card">

        <div className="skill-gap-card-header">

          <div>
            <h2>Skill Coverage</h2>

            <p>
              How well your current skills match the analyzed job
              requirements.
            </p>
          </div>

          <strong className="coverage-percentage">
            {skillCoverage}%
          </strong>

        </div>


        <div className="coverage-bar">

          <div
            className="coverage-fill"
            style={{
              width: `${skillCoverage}%`,
            }}
          />

        </div>


        <div className="coverage-labels">
          <span>
            {matchedSkills.length} matched
          </span>

          <span>
            {missingSkills.length} missing
          </span>
        </div>

      </div>


      {/* =====================================
          MISSING SKILLS
      ===================================== */}

      <div className="skill-gap-card">

        <div className="skill-gap-card-header">

          <div>
            <h2>Skills You Need to Improve</h2>

            <p>
              These skills are required by the jobs analyzed but were
              not detected in your resume.
            </p>
          </div>

          <span className="missing-count">
            {missingSkills.length} skills
          </span>

        </div>


        {missingSkills.length > 0 ? (

          <div className="missing-skills-list">

            {missingSkills.map((skill, index) => (

              <div
                className="missing-skill-item"
                key={index}
              >

                <div className="missing-skill-icon">
                  ⚡
                </div>

                <div className="missing-skill-content">

                  <h3>
                    {skill.charAt(0).toUpperCase() +
                      skill.slice(1)}
                  </h3>

                  <p>
                    Recommended for your matched job opportunities.
                  </p>

                </div>

                <span className="priority-badge">
                  Improve
                </span>

              </div>

            ))}

          </div>

        ) : (

          <div className="no-gap-message">

            <div>🎉</div>

            <h3>No major skill gaps detected</h3>

            <p>
              Your current skills match the available job
              requirements well.
            </p>

          </div>

        )}

      </div>


      {/* =====================================
          YOUR CURRENT SKILLS
      ===================================== */}

      <div className="skill-gap-card">

        <div className="skill-gap-card-header">

          <div>
            <h2>Your Current Skills</h2>

            <p>
              Skills detected from your uploaded resume.
            </p>
          </div>

          <span className="current-count">
            {resumeSkills.length} skills
          </span>

        </div>


        <div className="current-skills-list">

          {resumeSkills.length > 0 ? (

            resumeSkills.map((skill, index) => (

              <span
                className="current-skill-tag"
                key={index}
              >
                ✓ {skill}
              </span>

            ))

          ) : (

            <p className="no-skills-text">
              No skills detected in the resume.
            </p>

          )}

        </div>

      </div>

    </section>
  );
};

export default SkillGap;