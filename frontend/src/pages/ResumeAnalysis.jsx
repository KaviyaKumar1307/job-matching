import React from "react";

const ResumeAnalysis = ({ analysis, file }) => {

  // ==============================
  // NO ANALYSIS YET
  // ==============================

  if (!analysis) {

    return (

      <section className="dashboard">

        <div className="analysis-empty-page">

          <div className="analysis-empty-icon">
            📄
          </div>

          <h2>
            No Resume Analysis Yet
          </h2>

          <p>
            Upload your resume from the Dashboard
            and click "Analyze Resume" to see
            your detailed AI analysis here.
          </p>

        </div>

      </section>

    );
  }


  // ==============================
  // RESUME SCORE
  // ==============================

  const score = analysis.resume?.skill_count
    ? Math.min(
        analysis.resume.skill_count * 8,
        100
      )
    : 0;


  // ==============================
  // COMPONENT
  // ==============================

  return (

    <section className="dashboard resume-analysis-page">


      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <div className="page-title">

        <div>

          <h1>
            Resume Analysis
          </h1>

          <p>
            Detailed AI-powered analysis
            of your resume
          </p>

        </div>


        <div className="analysis-complete">
          ✓ Analysis Complete
        </div>

      </div>


      {/* =====================================
          STAT CARDS
      ===================================== */}

      <div className="analysis-stats">


        {/* RESUME SCORE */}

        <div className="analysis-stat">

          <div className="analysis-stat-icon purple">
            🎯
          </div>

          <div>

            <span>
              Resume Score
            </span>

            <strong>
              {score}%
            </strong>

          </div>

        </div>


        {/* SKILLS */}

        <div className="analysis-stat">

          <div className="analysis-stat-icon green">
            🧠
          </div>

          <div>

            <span>
              Skills Found
            </span>

            <strong>
              {analysis.resume?.skill_count || 0}
            </strong>

          </div>

        </div>


        {/* JOBS */}

        <div className="analysis-stat">

          <div className="analysis-stat-icon blue">
            💼
          </div>

          <div>

            <span>
              Jobs Analyzed
            </span>

            <strong>
              {analysis.all_jobs?.length || 0}
            </strong>

          </div>

        </div>


        {/* TOP MATCH */}

        <div className="analysis-stat">

          <div className="analysis-stat-icon orange">
            🏆
          </div>

          <div>

            <span>
              Top Match
            </span>

            <strong>
              {analysis.top_jobs?.[0]?.match_score || 0}%
            </strong>

          </div>

        </div>

      </div>


      {/* =====================================
          OVERVIEW + SCORE
      ===================================== */}

      <div className="analysis-two-column">


        {/* RESUME OVERVIEW */}

        <div className="detail-card">

          <div className="detail-card-header">

            <div className="detail-icon">
              📄
            </div>

            <div>

              <h2>
                Resume Overview
              </h2>

              <p>
                Information extracted
                from your resume
              </p>

            </div>

          </div>


          <div className="overview-list">

            <div>

              <span>
                Resume File
              </span>

              <strong>

                {file?.name ||
                  analysis.resume?.filename ||
                  "Resume"}

              </strong>

            </div>


            <div>

              <span>
                Skills Detected
              </span>

              <strong>
                {analysis.resume?.skill_count || 0}
              </strong>

            </div>


            <div>

              <span>
                Jobs Analyzed
              </span>

              <strong>
                {analysis.all_jobs?.length || 0}
              </strong>

            </div>

          </div>

        </div>


        {/* SCORE */}

        <div className="detail-card">

          <div className="detail-card-header">

            <div className="detail-icon">
              📊
            </div>

            <div>

              <h2>
                Resume Score
              </h2>

              <p>
                Based on detected skills
              </p>

            </div>

          </div>


          <div className="large-score">


            <div
              className="score-ring"
              style={{
                background: `conic-gradient(
                  #635bff ${score * 3.6}deg,
                  #eeeeF5 ${score * 3.6}deg
                )`
              }}
            >

              <span>
                {score}%
              </span>

            </div>


            <div>

              <h3>

                {score >= 80
                  ? "Excellent Profile"
                  : score >= 60
                  ? "Good Profile"
                  : "Needs Improvement"}

              </h3>


              <p>

                Your resume contains{" "}
                {analysis.resume?.skill_count || 0}
                {" "}
                technical skills detected
                by our AI system.

              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          SKILLS DETECTED
      ===================================== */}

      <div className="detail-card">

        <div className="detail-card-header">

          <div className="detail-icon">
            🧠
          </div>

          <div>

            <h2>
              Skills Detected
            </h2>

            <p>
              Technical skills identified
              from your resume
            </p>

          </div>

        </div>


        <div className="skills-list">

          {analysis.resume?.skills?.length ? (

            analysis.resume.skills.map(
              (skill, index) => (

                <span
                  className="large-skill"
                  key={index}
                >
                  ✓ {skill}
                </span>

              )
            )

          ) : (

            <p>
              No skills detected.
            </p>

          )}

        </div>

      </div>


      {/* =====================================
          TOP JOB MATCHES
      ===================================== */}

      <div className="detail-card">

        <div className="detail-card-header">

          <div className="detail-icon">
            💼
          </div>

          <div>

            <h2>
              Top Job Matches
            </h2>

            <p>
              Jobs recommended based
              on your resume
            </p>

          </div>

        </div>


        <div className="detailed-job-list">

          {analysis.top_jobs?.length ? (

            analysis.top_jobs.map(
              (job, index) => (

                <div
                  className="detailed-job"
                  key={index}
                >


                  <div className="detailed-job-info">

                    <div className="job-round-icon">
                      💼
                    </div>

                    <div>

                      <h3>
                        {job.title}
                      </h3>

                      <p>
                        {job.company ||
                          "AI Recommended Company"}
                      </p>

                    </div>

                  </div>


                  <div className="job-match-area">


                    <div className="match-bar">

                      <div
                        className="match-fill"
                        style={{
                          width: `${job.match_score || 0}%`
                        }}
                      />

                    </div>


                    <strong>
                      {job.match_score || 0}%
                    </strong>

                  </div>

                </div>

              )
            )

          ) : (

            <p>
              No job matches available.
            </p>

          )}

        </div>

      </div>


      {/* =====================================
          MATCHED SKILLS PER JOB
      ===================================== */}

      {analysis.top_jobs?.length > 0 && (

        <div className="detail-card">

          <div className="detail-card-header">

            <div className="detail-icon">
              🔎
            </div>

            <div>

              <h2>
                Job Skill Matching
              </h2>

              <p>
                Skills matching your
                recommended job roles
              </p>

            </div>

          </div>


          <div className="detailed-job-list">

            {analysis.top_jobs.map(
              (job, index) => (

                <div
                  className="detailed-job"
                  key={index}
                >

                  <div>

                    <h3>
                      {job.title}
                    </h3>

                    <div className="skills-list">

                      {job.matched_skills?.map(
                        (skill, skillIndex) => (

                          <span
                            className="large-skill"
                            key={skillIndex}
                          >
                            ✓ {skill}
                          </span>

                        )
                      )}

                    </div>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      )}


      {/* =====================================
          AI RECOMMENDATIONS
      ===================================== */}

      <div className="detail-card recommendation-box">

        <div className="detail-card-header">

          <div className="detail-icon">
            💡
          </div>

          <div>

            <h2>
              AI Career Recommendations
            </h2>

            <p>
              Suggestions based on
              your resume
            </p>

          </div>

        </div>


        <div className="recommendation-list">


          <div className="recommendation-item">

            <span>
              ✓
            </span>

            <div>

              <strong>
                Highlight your strongest skills
              </strong>

              <p>
                Keep your most relevant
                technical skills clearly
                visible on your resume.
              </p>

            </div>

          </div>


          <div className="recommendation-item">

            <span>
              ✓
            </span>

            <div>

              <strong>
                Target high-match roles
              </strong>

              <p>
                Focus on jobs with a high
                similarity to your current
                skill set.
              </p>

            </div>

          </div>


          <div className="recommendation-item">

            <span>
              ✓
            </span>

            <div>

              <strong>
                Improve your skill gaps
              </strong>

              <p>
                Learn missing skills required
                for your desired job roles.
              </p>

            </div>

          </div>


        </div>

      </div>

    </section>

  );
};

export default ResumeAnalysis;