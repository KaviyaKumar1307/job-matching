import React from "react";

const CareerRoadmap = ({ analysis }) => {

  // Get skills from the actual resume analysis
  const resumeSkills = analysis?.resume?.skills || [];

  // Get missing skills from Skill Gap if available
  const allJobs = analysis?.all_jobs || [];

  // Collect job-required skills
  const requiredSkills = [];

  allJobs.forEach((job) => {
    const skills =
      job.required_skills ||
      job.skills ||
      job.matched_skills ||
      [];

    if (Array.isArray(skills)) {
      skills.forEach((skill) => {
        requiredSkills.push(
          String(skill).trim().toLowerCase()
        );
      });
    }
  });

  // Remove duplicates
  const uniqueRequiredSkills = [
    ...new Set(requiredSkills),
  ];

  // Normalize resume skills
  const normalizedResumeSkills = resumeSkills.map(
    (skill) =>
      String(skill).trim().toLowerCase()
  );

  // Find missing skills
  const missingSkills =
    uniqueRequiredSkills.filter(
      (skill) =>
        !normalizedResumeSkills.includes(skill)
    );

  // Show maximum 6 important missing skills
  const prioritySkills =
    missingSkills.slice(0, 6);

  // Format skill names
  const formatSkill = (skill) => {
    return skill
      .split(" ")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1)
      )
      .join(" ");
  };

  // No analysis yet
  if (!analysis) {
    return (
      <div className="career-roadmap-page">

        <div className="roadmap-header">
          <h1>Career Roadmap 🚀</h1>

          <p>
            Your personalized roadmap to become
            job-ready.
          </p>
        </div>

        <div className="roadmap-empty">

          <div className="roadmap-empty-icon">
            🗺️
          </div>

          <h2>
            Analyze Your Resume First
          </h2>

          <p>
            Upload and analyze your resume to
            generate your personalized career roadmap.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="career-roadmap-page">

      {/* =================================
          HEADER
      ================================= */}

      <div className="roadmap-header">

        <div>
          <h1>
            Career Roadmap 🚀
          </h1>

          <p>
            A personalized path based on your
            resume and skill gaps.
          </p>
        </div>

        <div className="ai-roadmap-badge">
          ✨ AI Generated
        </div>

      </div>


      {/* =================================
          CURRENT PROFILE
      ================================= */}

      <div className="roadmap-profile">

        <div className="profile-icon">
          👩‍💻
        </div>

        <div className="profile-content">

          <span>
            YOUR CURRENT PROFILE
          </span>

          <h2>
            {analysis.resume?.name ||
              "Software Developer Candidate"}
          </h2>

          <p>
            {resumeSkills.length} skills detected
            from your resume
          </p>

        </div>

        <div className="profile-score">

          <strong>
            {resumeSkills.length}
          </strong>

          <span>
            Current Skills
          </span>

        </div>

      </div>


      {/* =================================
          ROADMAP
      ================================= */}

      <div className="roadmap-card">

        <div className="roadmap-title">

          <div>
            <h2>
              Your Career Path
            </h2>

            <p>
              Follow these steps to improve
              your job readiness.
            </p>
          </div>

        </div>


        <div className="roadmap-timeline">


          {/* STEP 1 */}

          <div className="roadmap-step">

            <div className="step-number completed">
              1
            </div>

            <div className="step-line"></div>

            <div className="step-content">

              <div className="step-top">

                <div>
                  <span className="step-label">
                    CURRENT STAGE
                  </span>

                  <h3>
                    Strengthen Your Fundamentals
                  </h3>
                </div>

                <span className="step-status completed-status">
                  ✓ Started
                </span>

              </div>

              <p>
                Build a strong foundation in the
                technologies already identified
                in your resume.
              </p>

              <div className="roadmap-skills">

                {resumeSkills
                  .slice(0, 5)
                  .map((skill, index) => (

                    <span
                      key={index}
                      className="roadmap-skill current"
                    >
                      ✓ {skill}
                    </span>

                  ))}

              </div>

            </div>

          </div>


          {/* STEP 2 */}

          <div className="roadmap-step">

            <div className="step-number">
              2
            </div>

            <div className="step-line"></div>

            <div className="step-content">

              <div className="step-top">

                <div>
                  <span className="step-label">
                    NEXT STEP
                  </span>

                  <h3>
                    Close Your Skill Gaps
                  </h3>
                </div>

                <span className="step-status">
                  Recommended
                </span>

              </div>

              <p>
                Focus on the skills that are
                missing from your profile but
                appear in your target job requirements.
              </p>

              <div className="roadmap-skills">

                {prioritySkills.length > 0 ? (

                  prioritySkills.map(
                    (skill, index) => (

                      <span
                        key={index}
                        className="roadmap-skill missing"
                      >
                        + {formatSkill(skill)}
                      </span>

                    )
                  )

                ) : (

                  <span className="roadmap-skill current">
                    ✓ No major skill gaps detected
                  </span>

                )}

              </div>

            </div>

          </div>


          {/* STEP 3 */}

          <div className="roadmap-step">

            <div className="step-number">
              3
            </div>

            <div className="step-line"></div>

            <div className="step-content">

              <div className="step-top">

                <div>
                  <span className="step-label">
                    BUILD
                  </span>

                  <h3>
                    Build Real-World Projects
                  </h3>
                </div>

                <span className="step-status">
                  Recommended
                </span>

              </div>

              <p>
                Create practical projects that
                demonstrate your technical skills
                and strengthen your portfolio.
              </p>

              <div className="project-suggestions">

                <div className="project-item">
                  <span>💻</span>
                  <div>
                    <strong>
                      Full-Stack Application
                    </strong>
                    <small>
                      Build an application using
                      your strongest technologies.
                    </small>
                  </div>
                </div>

                <div className="project-item">
                  <span>🤖</span>
                  <div>
                    <strong>
                      AI/ML Project
                    </strong>
                    <small>
                      Apply machine learning to a
                      practical real-world problem.
                    </small>
                  </div>
                </div>

              </div>

            </div>

          </div>


          {/* STEP 4 */}

          <div className="roadmap-step">

            <div className="step-number">
              4
            </div>

            <div className="step-line"></div>

            <div className="step-content">

              <div className="step-top">

                <div>
                  <span className="step-label">
                    PREPARE
                  </span>

                  <h3>
                    Prepare for Interviews
                  </h3>
                </div>

                <span className="step-status">
                  Upcoming
                </span>

              </div>

              <p>
                Prepare technical concepts,
                coding problems, projects and
                common interview questions.
              </p>

              <div className="interview-list">

                <span>
                  ✓ Data Structures & Algorithms
                </span>

                <span>
                  ✓ Core Programming
                </span>

                <span>
                  ✓ SQL & Databases
                </span>

                <span>
                  ✓ Project Explanation
                </span>

              </div>

            </div>

          </div>


          {/* STEP 5 */}

          <div className="roadmap-step last-step">

            <div className="step-number final-step">
              5
            </div>

            <div className="step-content">

              <div className="step-top">

                <div>
                  <span className="step-label">
                    GOAL
                  </span>

                  <h3>
                    Become Job Ready 🎯
                  </h3>
                </div>

                <span className="step-status final-status">
                  Goal
                </span>

              </div>

              <p>
                Update your resume, showcase your
                projects and start applying to
                suitable opportunities.
              </p>

              <div className="job-ready-list">

                <span>
                  ✓ Resume optimized
                </span>

                <span>
                  ✓ Projects completed
                </span>

                <span>
                  ✓ Interview preparation
                </span>

                <span>
                  ✓ Start applying
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CareerRoadmap;