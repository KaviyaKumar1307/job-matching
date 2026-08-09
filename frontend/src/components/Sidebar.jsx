import React from "react";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Target,
  Map,
  Sparkles
} from "lucide-react";


const Sidebar = ({ activePage, setActivePage }) => {

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Resume Analysis",
      icon: FileText
    },
    {
      name: "Job Matching",
      icon: Briefcase
    },
    {
      name: "Skill Gap",
      icon: Target
    },
    {
      name: "Career Roadmap",
      icon: Map
    }
  ];


  return (

    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-5">

      {/* Logo */}

      <div className="flex items-center gap-3 mb-10">

        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">

          <Sparkles
            size={21}
            className="text-white"
          />

        </div>

        <div>

          <h1 className="font-bold text-lg text-slate-800">
            CareerAI
          </h1>

          <p className="text-xs text-slate-400">
            Career Intelligence
          </p>

        </div>

      </div>


      {/* Menu */}

      <nav className="space-y-2">

        {menuItems.map((item) => {

          const Icon = item.icon;

          const active =
            activePage === item.name;

          return (

            <button
              key={item.name}
              onClick={() =>
                setActivePage(item.name)
              }
              className={`
                w-full flex items-center gap-3
                px-4 py-3 rounded-xl
                text-sm font-medium
                transition
                ${
                  active
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50"
                }
              `}
            >

              <Icon size={19} />

              {item.name}

            </button>

          );

        })}

      </nav>


      {/* Bottom Card */}

      <div className="mt-10 p-4 rounded-2xl bg-indigo-50">

        <p className="text-sm font-semibold text-indigo-700">
          Improve your career
        </p>

        <p className="text-xs text-indigo-500 mt-2">
          Complete your skill roadmap to become job ready.
        </p>

      </div>

    </aside>

  );
};


export default Sidebar;