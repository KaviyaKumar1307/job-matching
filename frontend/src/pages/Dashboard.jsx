import React from "react";

import {
  FileCheck,
  Briefcase,
  Target,
  Award
} from "lucide-react";

import StatCard from "../components/StatCard";
import ResumeUpload from "../components/ResumeUpload";
import JobCard from "../components/JobCard";


const Dashboard = ({
    analysis,
    setAnalysis,
    user
}) => {


  const resume =
    analysis?.resume;


  const jobs =
    analysis?.top_jobs || [];


  const handleAnalysisComplete =
    (result) => {

      console.log(
        "Dashboard received:",
        result
      );

      setAnalysis(result);

    };


  const resumeScore =
    resume?.skill_count
      ? Math.min(
          resume.skill_count * 8,
          100
        )
      : "--";


  return (

    <div className="p-8">

      {/* Welcome */}

      <div className="mb-8">

     <h1 className="text-2xl font-bold text-slate-800">

    Welcome back, {user?.name || "User"} 👋

</h1>

        <p className="text-slate-400 mt-1">

          Let's analyze your career potential.

        </p>

      </div>


      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        <StatCard
          title="Resume Score"
          value={
            resumeScore === "--"
              ? "--"
              : `${resumeScore}%`
          }
          description="Based on detected skills"
          icon={FileCheck}
        />

        <StatCard
          title="Jobs Matched"
          value={
            analysis
              ? analysis.all_jobs?.length || 0
              : "--"
          }
          description="Jobs analyzed"
          icon={Briefcase}
        />

        <StatCard
          title="Skills Found"
          value={
            resume?.skill_count || "--"
          }
          description="Technical skills detected"
          icon={Target}
        />

        <StatCard
          title="Top Match"
          value={
            jobs.length
              ? `${jobs[0].match_score}%`
              : "--"
          }
          description={
            jobs.length
              ? jobs[0].title
              : "Analyze your resume"
          }
          icon={Award}
        />

      </div>


      {/* Upload */}

      {!analysis && (

        <div className="max-w-2xl mb-8">

          <ResumeUpload
            onAnalysisComplete={
              handleAnalysisComplete
            }
          />

        </div>

      )}


      {/* Results */}

      {analysis && (

        <>

          {/* Resume Skills */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8">

            <h2 className="text-lg font-semibold text-slate-800">
              Skills Detected
            </h2>

            <p className="text-sm text-slate-400 mt-1">
              AI extracted these skills from your resume.
            </p>


            <div className="flex flex-wrap gap-2 mt-5">

              {resume.skills.map(
                (skill) => (

                  <span
                    key={skill}
                    className="px-3 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-medium"
                  >
                    {skill}
                  </span>

                )
              )}

            </div>

          </div>


          {/* Jobs */}

          <div>

            <div className="flex items-center justify-between mb-5">

              <div>

                <h2 className="text-lg font-semibold text-slate-800">
                  Top Job Matches
                </h2>

                <p className="text-sm text-slate-400">
                  Jobs ranked using AI similarity analysis.
                </p>

              </div>

            </div>


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

              {jobs.map(
                (job, index) => (

                  <JobCard
                    key={index}
                    job={job}
                  />

                )
              )}

            </div>

          </div>

        </>

      )}

    </div>

  );
};


export default Dashboard;