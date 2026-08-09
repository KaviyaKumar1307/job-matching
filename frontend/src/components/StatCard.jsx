import React from "react";


const StatCard = ({
  title,
  value,
  description,
  icon: Icon
}) => {

  return (

    <div className="bg-white rounded-2xl border border-slate-200 p-5">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h3 className="text-3xl font-bold text-slate-800 mt-2">
            {value}
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            {description}
          </p>

        </div>


        <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">

          {Icon && (
            <Icon
              size={21}
              className="text-indigo-600"
            />
          )}

        </div>

      </div>

    </div>

  );
};


export default StatCard;