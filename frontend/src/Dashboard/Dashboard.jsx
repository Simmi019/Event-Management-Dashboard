// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Dashboard = () => {
//   const navigate = useNavigate();

//   const dashboardItems = [
//     {
//       title: "Budget Planner",
//       description: "Manage your financial budget effectively",
//       icon: "💰",
//       route: "/budgetplanner",
//       bgColor: "bg-teal-100",
//       textColor: "text-teal-800",
//       hoverColor: "hover:bg-teal-200"
//     },
//     {
//       title: "Vendor Directory", 
//       description: "Find and manage event vendors",
//       icon: "🤝",
//       route: "/vendors",
//       bgColor: "bg-purple-100",
//       textColor: "text-purple-800",
//       hoverColor: "hover:bg-purple-200"
//     },
//     {
//       title: "Savings Goals",
//       description: "Set and achieve your savings goals",
//       icon: "🎯",
//       route: "/savings-goals",
//       bgColor: "bg-green-100",
//       textColor: "text-green-800",
//       hoverColor: "hover:bg-green-200"
//     },
//     {
//       title: "Event Planning",
//       description: "Plan and organize your events",
//       icon: "📅",
//       route: "/events",
//       bgColor: "bg-orange-100",
//       textColor: "text-orange-800",
//       hoverColor: "hover:bg-orange-200"
//     }
//   ];

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">

//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         <div className="max-w-7xl mx-auto">
//           {/* Dashboard Cards Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {dashboardItems.map((item) => (
//               <div
//                 key={item.title}
//                 onClick={() => navigate(item.route)}
//                 className={`${item.bgColor} ${item.hoverColor} ${item.textColor} 
//                   cursor-pointer p-6 rounded-xl shadow-sm border border-transparent
//                   hover:border-gray-200 transition-all duration-200 flex flex-col`}
//               >
//                 <div className="text-4xl mb-4">{item.icon}</div>
//                 <h3 className="text-xl font-bold mb-2">{item.title}</h3>
//                 <p className="text-sm opacity-90">{item.description}</p>
//                 <div className="mt-4 text-sm font-medium opacity-80">
//                   Go to {item.title} →
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Quick Stats Section */}
          
              
//         </div>
//       </main>
//     </div>
//   );
// };
// export default Dashboard;

import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const dashboardItems = [
    {
      title: "Budget Planner",
      description: "Manage your financial budget effectively",
      icon: "💰",
      route: "/budgetplanner",
      bgColor: "bg-teal-200",
      textColor: "text-teal-900",
      hoverColor: "hover:bg-teal-300"
    },
    {
      title: "Vendor Directory",
      description: "Find and manage event vendors",
      icon: "🤝",
      route: "/vendors",
      bgColor: "bg-purple-200",
      textColor: "text-purple-900",
      hoverColor: "hover:bg-purple-300"
    },
    {
      title: "Savings Goals",
      description: "Set and achieve your savings goals",
      icon: "🎯",
      route: "/savings-goals",
      bgColor: "bg-green-200",
      textColor: "text-green-900",
      hoverColor: "hover:bg-green-300"
    },
    {
      title: "Event Planning",
      description: "Plan and organize your events",
      icon: "📅",
      route: "/events",
      bgColor: "bg-orange-200",
      textColor: "text-orange-900",
      hoverColor: "hover:bg-orange-300"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-100 to-gray-200">
      {/* Main Content */}
      <main className="flex-1 pt-24 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Dashboard Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {dashboardItems.map((item) => (
              <div
                key={item.title}
                onClick={() => navigate(item.route)}
                className={`${item.bgColor} ${item.hoverColor} ${item.textColor} 
                  cursor-pointer p-8 rounded-2xl shadow-md border border-gray-200
                  hover:shadow-lg transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.description}</p>
                </div>
                <div className="mt-4 text-sm font-medium opacity-80">
                  Go to {item.title} →
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
