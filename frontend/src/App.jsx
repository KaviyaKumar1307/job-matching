import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import JobMatching from "./pages/JobMatching";


function App() {

 



  const [activePage, setActivePage] = useState("Dashboard");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  const menuItems = [
    {
      name: "Dashboard",
      icon: "▦",
    },
    {
      name: "Resume Analysis",
      icon: "📄",
    },
    {
      name: "Job Matching",
      icon: "💼",
    },
    {
      name: "Skill Gap",
      icon: "🎯",
    },
    {
      name: "Career Roadmap",
      icon: "🚀",
    },
  ];


  // ================= FILE SELECT =================

  const handleFileChange = (event) => {

    const selectedFile = event.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setError("");
    }
  };


  // ================= ANALYZE RESUME =================

  const handleAnalyze = async () => {

    if (!file) {
      setError("Please select your resume first.");
      return;
    }

    try {

      setLoading(true);
      setError("");
      setAnalysis(null);

      const formData = new FormData();

      formData.append("resume", file);

      console.log("Sending resume:", file.name);

      const response = await axios.post(
        "http://localhost:5000/api/resume/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Analysis response:", response.data);

      setAnalysis(response.data.data);

    } catch (error) {

      console.error(
        "Resume analysis error:",
        error
      );

      if (error.response) {

        setError(
          error.response.data?.message ||
          "Server returned an error."
        );

      } else if (error.request) {

        setError(
          "Cannot connect to backend. Make sure Node server is running on port 5000."
        );

      } else {

        setError(
          "Something went wrong while analyzing the resume."
        );
      }

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className="app">


      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="logo-section">

          <div className="logo-icon">
            ✨
          </div>

          <div>

            <h1>
              CareerAI
            </h1>

            <p>
              Career Intelligence
            </p>

          </div>

        </div>


        {/* NAVIGATION */}

        <nav className="navigation">

          {menuItems.map((item) => (

            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() =>
                setActivePage(item.name)
              }
            >

              <span className="nav-icon">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>

            </button>

          ))}

        </nav>


        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <div className="career-card">

            <div className="career-card-icon">
              🚀
            </div>

            <h3>
              Improve your career
            </h3>

            <p>
              Complete your skill roadmap
              to become job ready.
            </p>

            <button
              onClick={() =>
                setActivePage("Career Roadmap")
              }
            >
              View Roadmap →
            </button>

          </div>

        </div>

      </aside>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="main-content">


        {/* ================= HEADER ================= */}

        <header className="header">

          <div>

            <h2>
              {activePage === "Dashboard"
                ? "AI Career Dashboard"
                : activePage}
            </h2>

            <p>
              {activePage === "Dashboard"
                ? "Analyze your career potential"
                : "AI-powered career intelligence"}
            </p>

          </div>


          <div className="header-right">

            <button className="notification">
              🔔
              <span></span>
            </button>


            <div className="profile">

              <div className="profile-avatar">
                K
              </div>

              <div>

                <strong>
                  Kaviya
                </strong>

                <small>
                  Candidate
                </small>

              </div>

            </div>

          </div>

        </header>


        {/* =====================================================
            DASHBOARD PAGE
        ===================================================== */}

        {activePage === "Dashboard" && (

          <section className="dashboard">


            {/* WELCOME */}

            <div className="welcome">

              <h1>
                Welcome back, Kaviya 👋
              </h1>

              <p>
                Let's analyze your career potential
                and find the right opportunities.
              </p>

            </div>


            {/* ================= STAT CARDS ================= */}

            <div className="stats-grid">


              {/* RESUME SCORE */}

              <div className="stat-card">

                <div className="stat-top">

                  <div>

                    <p>
                      Resume Score
                    </p>

                    <h2>

                      {analysis?.resume?.skill_count
                        ? `${Math.min(
                            analysis.resume.skill_count * 8,
                            100
                          )}%`
                        : "--"}

                    </h2>

                    <span>
                      Upload resume to calculate
                    </span>

                  </div>

                  <div className="stat-icon purple">
                    📄
                  </div>

                </div>

              </div>


              {/* JOBS MATCHED */}

              <div className="stat-card">

                <div className="stat-top">

                  <div>

                    <p>
                      Jobs Matched
                    </p>

                    <h2>
                      {analysis?.all_jobs?.length || "--"}
                    </h2>

                    <span>
                      AI matched opportunities
                    </span>

                  </div>

                  <div className="stat-icon blue">
                    💼
                  </div>

                </div>

              </div>


              {/* SKILLS FOUND */}

              <div className="stat-card">

                <div className="stat-top">

                  <div>

                    <p>
                      Skills Found
                    </p>

                    <h2>
                      {analysis?.resume?.skill_count || "--"}
                    </h2>

                    <span>
                      Skills detected from resume
                    </span>

                  </div>

                  <div className="stat-icon green">
                    🎯
                  </div>

                </div>

              </div>


              {/* TOP MATCH */}

              <div className="stat-card">

                <div className="stat-top">

                  <div>

                    <p>
                      Top Match
                    </p>

                    <h2>

                      {analysis?.top_jobs?.length
                        ? `${analysis.top_jobs[0].match_score}%`
                        : "--"}

                    </h2>

                    <span>

                      {analysis?.top_jobs?.length
                        ? analysis.top_jobs[0].title
                        : "Best job match"}

                    </span>

                  </div>

                  <div className="stat-icon orange">
                    🏆
                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                UPLOAD + AI INSIGHTS
            ================================================= */}

            <div className="content-grid">


              {/* UPLOAD CARD */}

              <div className="upload-card">

                <div className="section-title">

                  <div className="section-icon">
                    📄
                  </div>

                  <div>

                    <h2>
                      Resume Intelligence
                    </h2>

                    <p>
                      Upload your resume for AI analysis
                    </p>

                  </div>

                </div>


                {/* FILE UPLOAD */}

                <label className="upload-area">

                  <div className="upload-icon">
                    ⬆
                  </div>


                  <h3>

                    {file
                      ? file.name
                      : "Upload your resume"}

                  </h3>


                  <p>

                    {file
                      ? "PDF selected"
                      : "Drag & drop your PDF here or click to browse"}

                  </p>


                  <span className="file-info">
                    Maximum file size: 5 MB
                  </span>


                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                  />

                </label>


                {/* ANALYZE BUTTON */}

                <button
                  className="analyze-button"
                  onClick={handleAnalyze}
                  disabled={!file || loading}
                >

                  {loading
                    ? "🤖 Analyzing Resume..."
                    : "✨ Analyze Resume"}

                </button>


                {/* ERROR */}

                {error && (

                  <div className="error-message">
                    ⚠️ {error}
                  </div>

                )}

              </div>


              {/* AI INSIGHTS */}

              <div className="insights-card">

                <div className="section-title">

                  <div className="section-icon">
                    💡
                  </div>

                  <div>

                    <h2>
                      AI Insights
                    </h2>

                    <p>
                      Your career intelligence
                    </p>

                  </div>

                </div>


                {analysis ? (

                  <div className="analysis-result">

                    <h3>
                      🎯 Skills Detected
                    </h3>


                    <div className="skills-container">

                      {analysis.resume?.skills?.map(
                        (skill) => (

                          <span
                            key={skill}
                            className="skill-tag"
                          >
                            {skill}
                          </span>

                        )
                      )}

                    </div>

                  </div>

                ) : (

                  <div className="empty-insight">

                    <div>
                      🤖
                    </div>

                    <h3>
                      No analysis yet
                    </h3>

                    <p>
                      Upload your resume to get
                      personalized AI insights.
                    </p>

                  </div>

                )}

              </div>

            </div>


            {/* =================================================
                TOP JOB MATCHES
            ================================================= */}

            <div className="jobs-section">

              <div className="jobs-header">

                <div>

                  <h2>
                    Top Job Matches
                  </h2>

                  <p>
                    AI-powered job recommendations
                    based on your resume.
                  </p>

                </div>

                <button
                  className="view-all"
                  onClick={() =>
                    setActivePage("Job Matching")
                  }
                >
                  View all →
                </button>

              </div>


              {analysis?.top_jobs?.length ? (

                <div className="job-list">

                  {analysis.top_jobs.map(
                    (job, index) => (

                      <div
                        className="job-card"
                        key={index}
                      >

                        <div className="job-left">

                          <div className="job-icon">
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


                            <div className="job-skills">

                              {job.matched_skills?.map(
                                (skill) => (

                                  <span key={skill}>
                                    {skill}
                                  </span>

                                )
                              )}

                            </div>

                          </div>

                        </div>


                        <div className="match-score">

                          <strong>
                            {job.match_score}%
                          </strong>

                          <small>
                            Match
                          </small>

                        </div>

                      </div>

                    )
                  )}

                </div>

              ) : (

                <div className="empty-jobs">

                  <div className="empty-jobs-icon">
                    💼
                  </div>

                  <h3>
                    No job matches yet
                  </h3>

                  <p>
                    Upload and analyze your resume
                    to discover suitable jobs.
                  </p>

                </div>

              )}

            </div>

          </section>

        )}


        {/* =====================================================
            RESUME ANALYSIS PAGE
        ===================================================== */}

        {activePage === "Resume Analysis" && (

          <ResumeAnalysis
            analysis={analysis}
            file={file}
          />

        )}


        {/* =====================================================
            TEMPORARY PAGES
        ===================================================== */}

        {activePage === "Job Matching" && (

  <JobMatching
    analysis={analysis}
  />

)}


        {activePage === "Skill Gap" && (

          <section className="dashboard">

            <div className="welcome">

              <h1>
                Skill Gap 🎯
              </h1>

              <p>
                Your missing skills analysis
                will appear here.
              </p>

            </div>

          </section>

        )}


        {activePage === "Career Roadmap" && (

          <section className="dashboard">

            <div className="welcome">

              <h1>
                Career Roadmap 🚀
              </h1>

              <p>
                Your personalized career roadmap
                will appear here.
              </p>

            </div>

                </section>

    )}

  </main>

</div>

  );
}

export default App;