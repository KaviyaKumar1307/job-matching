import React from "react";
import {
  Bell,
  UserCircle
} from "lucide-react";


const Navbar = () => {

  return (

    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      <div>

        <h2 className="text-xl font-semibold text-slate-800">
          AI Career Dashboard
        </h2>

        <p className="text-sm text-slate-400">
          Analyze your career potential
        </p>

      </div>


      <div className="flex items-center gap-5">

        <button className="relative">

          <Bell
            size={20}
            className="text-slate-500"
          />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />

        </button>


        <div className="flex items-center gap-2">

          <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center">

            <UserCircle
              size={22}
              className="text-indigo-600"
            />

          </div>

          <span className="text-sm font-medium">
            Kaviya
          </span>

        </div>

      </div>

    </header>

  );
};


export default Navbar;