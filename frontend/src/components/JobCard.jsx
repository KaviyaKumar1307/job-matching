import React from "react";
import {
  Briefcase,
  MapPin,
  CheckCircle,
  XCircle
} from "lucide-react";


const JobCard = ({ job }) => {

  return (

    <div className="bg-white border border-slate-200 rounded-2xl p-5">

      <div className="flex items-start justify-between">

        <div className="flex gap-3">

          <div className="w-11 h-11 bg-indigo-50 rounded-xl flex items-center justify-center">

            <Briefcase
              size={20}
              className="text-indigo-600"
            />

          </div>

          <div>

            <h3 className="font-semibold text-slate-800">
              {job.title}
            </h3>

            <p className="text-sm text-slate-400">
              {job.company}
            </p>

            <div className="flex items-center gap-1 mt-1">

              <MapPin
                size={13}
                className="text-slate-400"
              />

              <span className="text-xs text-slate-400">
                {job.location}
              </span>

            </div>

          </div>

        </div>


        <div className="text-right">

          <p className="text-2xl font-bold text-indigo-600">
            {job.match_score}%
          </p>

          <p className="text-xs text-slate-400">
            Match
          </p>

        </div>

      </div>


      <div className="mt-5">

        <p className="text-xs font-semibold text-slate-500 mb-2">
          Matched Skills
        </p>

        <div className="flex flex-wrap gap-2">

          {job.matched_skills?.map(
            (skill) => (

              <span
                key={skill}
                className="px-2.5 py-1 bg-green-50 text-green-600 rounded-lg text-xs flex items-center gap-1"
              >

                <CheckCircle size={12} />

                {skill}

              </span>

            )
          )}

        </div>

      </div>


      {job.missing_skills?.length > 0 && (

        <div className="mt-4">

          <p className="text-xs font-semibold text-slate-500 mb-2">
            Missing Skills
          </p>

          <div className="flex flex-wrap gap-2">

            {job.missing_skills.map(
              (skill) => (

                <span
                  key={skill}
                  className="px-2.5 py-1 bg-red-50 text-red-500 rounded-lg text-xs flex items-center gap-1"
                >

                  <XCircle size={12} />

                  {skill}

                </span>

              )
            )}

          </div>

        </div>

      )}

    </div>

  );
};


export default JobCard;