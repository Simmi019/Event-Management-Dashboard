// import { useState } from "react";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer,
//   Legend,
//   Tooltip,
// } from "recharts";

// const COLORS = [
//   "#8b5cf6",
//   "#a78bfa",
//   "#c4b5fd",
//   "#ddd6fe",
//   "#ede9fe",
//   "#7c3aed",
//   "#6d28d9",
// ];

// const eventTypes = [
//   { value: "wedding", label: "Wedding" },
//   { value: "corporate", label: "Corporate Event" },
//   { value: "birthday", label: "Birthday Party" },
//   { value: "conference", label: "Conference" },
//   { value: "other", label: "Other" },
// ];

// // Default budget allocations by event type
// const defaultAllocations = {
//   wedding: [
//     { name: "Venue", value: 40, description: "Ceremony and reception location" },
//     { name: "Catering", value: 25, description: "Food and beverages" },
//     { name: "Photography", value: 10, description: "Professional photography services" },
//     { name: "Decor", value: 10, description: "Flowers, centerpieces, and decorations" },
//     { name: "Attire", value: 8, description: "Wedding dress, suits, and accessories" },
//     { name: "Entertainment", value: 5, description: "DJ or live music" },
//     { name: "Miscellaneous", value: 2, description: "Favors, gifts, and unexpected expenses" },
//   ],
//   corporate: [
//     { name: "Venue", value: 35, description: "Event space rental" },
//     { name: "Catering", value: 30, description: "Food and beverages" },
//     { name: "Technology", value: 15, description: "AV equipment, presentations, and tech support" },
//     { name: "Speakers", value: 10, description: "Guest speakers and presenters" },
//     { name: "Marketing", value: 5, description: "Promotional materials and advertising" },
//     { name: "Decor", value: 3, description: "Stage design and branding elements" },
//     { name: "Miscellaneous", value: 2, description: "Unexpected expenses and contingency" },
//   ],
//   birthday: [
//     { name: "Venue", value: 30, description: "Party location" },
//     { name: "Food & Drinks", value: 35, description: "Catering, cake, and beverages" },
//     { name: "Entertainment", value: 15, description: "Music, games, or performers" },
//     { name: "Decor", value: 10, description: "Balloons, banners, and themed decorations" },
//     { name: "Gifts", value: 5, description: "Party favors for guests" },
//     { name: "Photography", value: 3, description: "Professional photos or photo booth" },
//     { name: "Miscellaneous", value: 2, description: "Unexpected expenses" },
//   ],
//   conference: [
//     { name: "Venue", value: 30, description: "Conference center or hotel" },
//     { name: "Catering", value: 25, description: "Meals, coffee breaks, and refreshments" },
//     { name: "Speakers", value: 20, description: "Keynote and session speakers" },
//     { name: "Technology", value: 15, description: "AV equipment, streaming, and app development" },
//     { name: "Marketing", value: 5, description: "Promotion and attendee acquisition" },
//     { name: "Staff", value: 3, description: "Event coordinators and on-site support" },
//     { name: "Miscellaneous", value: 2, description: "Unexpected expenses and contingency" },
//   ],
//   other: [
//     { name: "Venue", value: 35, description: "Event location" },
//     { name: "Catering", value: 30, description: "Food and beverages" },
//     { name: "Entertainment", value: 15, description: "Music and activities" },
//     { name: "Decor", value: 10, description: "Decorations and setup" },
//     { name: "Staff", value: 5, description: "Event coordinators and helpers" },
//     { name: "Marketing", value: 3, description: "Invitations and promotion" },
//     { name: "Miscellaneous", value: 2, description: "Unexpected expenses" },
//   ],
// };

// const BudgetPlanner = () => {
//   const [budget, setBudget] = useState("");
//   const [eventType, setEventType] = useState("wedding");
//   const [guestCount, setGuestCount] = useState("");
//   const [budgetBreakdown, setBudgetBreakdown] = useState(null);
//   const [customAllocations, setCustomAllocations] = useState([]);
//   const [isCustomizing, setIsCustomizing] = useState(false);

//   const calculateBudget = () => {
//     if (!budget || !guestCount) return;

//     const totalBudget = Number.parseFloat(budget);
//     const guests = Number.parseInt(guestCount);

//     // Use custom allocations if available, otherwise use default
//     const allocations = customAllocations.length > 0 
//       ? customAllocations 
//       : defaultAllocations[eventType];

//     const breakdown = allocations.map(item => ({
//       ...item,
//       value: Math.round((item.value / 100) * totalBudget),
//       perGuest: Math.round((item.value / 100) * totalBudget / guests),
//     }));

//     const perGuestCost = totalBudget / guests;

//     setBudgetBreakdown({
//       breakdown,
//       totalBudget,
//       perGuestCost: Math.round(perGuestCost),
//       guests,
//     });
//   };

//   const handleAllocationChange = (index, newValue) => {
//     const updated = [...customAllocations];
//     updated[index].value = newValue;
//     setCustomAllocations(updated);
//   };

//   const resetToDefaults = () => {
//     setCustomAllocations([]);
//     setIsCustomizing(false);
//   };

//   const startCustomizing = () => {
//     // Initialize custom allocations with current defaults
//     setCustomAllocations([...defaultAllocations[eventType]]);
//     setIsCustomizing(true);
//   };

//   // Format currency for Indian Rupees
//   const formatIndianRupees = (value) => {
//     return `₹${value.toLocaleString("en-IN")}`;
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
//       <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">
//         Event Budget Planner
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 p-4 bg-purple-50 rounded-lg">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Event Type
//           </label>
//           <select
//             value={eventType}
//             onChange={(e) => {
//               setEventType(e.target.value);
//               setCustomAllocations([]);
//               setIsCustomizing(false);
//             }}
//             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
//           >
//             {eventTypes.map((type) => (
//               <option key={type.value} value={type.value}>
//                 {type.label}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Total Budget (₹)
//           </label>
//           <input
//             type="number"
//             value={budget}
//             onChange={(e) => setBudget(e.target.value)}
//             placeholder="Enter your total budget"
//             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Number of Guests
//           </label>
//           <input
//             type="number"
//             value={guestCount}
//             onChange={(e) => setGuestCount(e.target.value)}
//             placeholder="Enter number of guests"
//             className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
//           />
//         </div>

//         <div className="flex items-end">
//           <button
//             onClick={calculateBudget}
//             className="w-full p-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors font-medium"
//           >
//             Calculate Budget Breakdown
//           </button>
//         </div>
//       </div>

//       {isCustomizing && (
//         <div className="mb-6 p-4 bg-yellow-50 rounded-lg">
//           <h3 className="text-lg font-semibold text-yellow-800 mb-3">
//             Customize Budget Allocation
//           </h3>
//           <p className="text-sm text-yellow-700 mb-3">
//             Adjust the percentages for each category. The total must equal 100%.
//           </p>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {customAllocations.map((item, index) => (
//               <div key={index} className="flex items-center justify-between p-2 bg-white rounded">
//                 <label className="text-sm font-medium text-gray-700 flex-1">
//                   {item.name}
//                 </label>
//                 <div className="flex items-center">
//                   <input
//                     type="number"
//                     min="0"
//                     max="100"
//                     value={item.value}
//                     onChange={(e) => handleAllocationChange(index, Number(e.target.value))}
//                     className="w-16 p-1 border border-gray-300 rounded text-center"
//                   />
//                   <span className="ml-1">%</span>
//                 </div>
//               </div>
//             ))}
//           </div>
          
//           <div className="flex justify-between mt-4">
//             <button
//               onClick={resetToDefaults}
//               className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
//             >
//               Reset to Defaults
//             </button>
//             <button
//               onClick={() => setIsCustomizing(false)}
//               className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
//             >
//               Apply Changes
//             </button>
//           </div>
//         </div>
//       )}

//       {budgetBreakdown && (
//         <div className="mt-8">
//           <div className="bg-purple-50 p-6 rounded-lg mb-8">
//             <h3 className="text-xl font-semibold text-purple-800 mb-4">
//               Budget Summary
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="bg-white p-4 rounded-md shadow-sm text-center">
//                 <p className="text-sm text-gray-500">Total Budget</p>
//                 <p className="text-2xl font-bold text-purple-700">
//                   {formatIndianRupees(budgetBreakdown.totalBudget)}
//                 </p>
//               </div>
//               <div className="bg-white p-4 rounded-md shadow-sm text-center">
//                 <p className="text-sm text-gray-500">Number of Guests</p>
//                 <p className="text-2xl font-bold text-purple-700">
//                   {budgetBreakdown.guests}
//                 </p>
//               </div>
//               <div className="bg-white p-4 rounded-md shadow-sm text-center">
//                 <p className="text-sm text-gray-500">Cost per Guest</p>
//                 <p className="text-2xl font-bold text-purple-700">
//                   {formatIndianRupees(budgetBreakdown.perGuestCost)}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//             <div className="bg-white p-6 rounded-lg shadow-sm">
//               <h3 className="text-lg font-semibold text-purple-800 mb-4">
//                 Budget Allocation
//               </h3>
//               <div className="h-64">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie
//                       data={budgetBreakdown.breakdown}
//                       cx="50%"
//                       cy="50%"
//                       labelLine={false}
//                       outerRadius={80}
//                       fill="#8884d8"
//                       dataKey="value"
//                       label={({ name, percent }) =>
//                         `${name} ${(percent * 100).toFixed(0)}%`
//                       }
//                     >
//                       {budgetBreakdown.breakdown.map((entry, index) => (
//                         <Cell
//                           key={`cell-${index}`}
//                           fill={COLORS[index % COLORS.length]}
//                         />
//                       ))}
//                     </Pie>
//                     <Tooltip
//                       formatter={(value) => formatIndianRupees(value)}
//                     />
//                     <Legend />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
            
//             <div className="bg-white p-6 rounded-lg shadow-sm">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold text-purple-800">
//                   Detailed Breakdown
//                 </h3>
//                 {!isCustomizing && (
//                   <button
//                     onClick={startCustomizing}
//                     className="text-sm text-purple-600 hover:text-purple-800 font-medium"
//                   >
//                     Customize
//                   </button>
//                 )}
//               </div>
              
//               <div className="overflow-y-auto max-h-64">
//                 <table className="min-w-full">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Category
//                       </th>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Amount
//                       </th>
//                       <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Per Guest
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {budgetBreakdown.breakdown.map((item, index) => (
//                       <tr key={index} className="hover:bg-gray-50">
//                         <td className="px-4 py-3 whitespace-nowrap">
//                           <div className="font-medium text-gray-900">
//                             {item.name}
//                           </div>
//                           <div className="text-xs text-gray-500">
//                             {item.description}
//                           </div>
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap text-gray-900 font-medium">
//                           {formatIndianRupees(item.value)}
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap text-gray-900">
//                           {formatIndianRupees(item.perGuest)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>

//         </div>
//       )}
//     </div>
//   );
// };

// export default BudgetPlanner;

import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const COLORS = [
  "#8b5cf6",
  "#a78bfa",
  "#c4b5fd",
  "#ddd6fe",
  "#ede9fe",
  "#7c3aed",
  "#6d28d9",
];

const eventTypes = [
  { value: "wedding", label: "Wedding" },
  { value: "corporate", label: "Corporate Event" },
  { value: "birthday", label: "Birthday Party" },
  { value: "conference", label: "Conference" },
  { value: "other", label: "Other" },
];

// Default budget allocations by event type
const defaultAllocations = {
  wedding: [
    { name: "Venue", value: 40, description: "Ceremony and reception location" },
    { name: "Catering", value: 25, description: "Food and beverages" },
    { name: "Photography", value: 10, description: "Professional photography services" },
    { name: "Decor", value: 10, description: "Flowers, centerpieces, and decorations" },
    { name: "Attire", value: 8, description: "Wedding dress, suits, and accessories" },
    { name: "Entertainment", value: 5, description: "DJ or live music" },
    { name: "Miscellaneous", value: 2, description: "Favors, gifts, and unexpected expenses" },
  ],
  corporate: [
    { name: "Venue", value: 35, description: "Event space rental" },
    { name: "Catering", value: 30, description: "Food and beverages" },
    { name: "Technology", value: 15, description: "AV equipment, presentations, and tech support" },
    { name: "Speakers", value: 10, description: "Guest speakers and presenters" },
    { name: "Marketing", value: 5, description: "Promotional materials and advertising" },
    { name: "Decor", value: 3, description: "Stage design and branding elements" },
    { name: "Miscellaneous", value: 2, description: "Unexpected expenses and contingency" },
  ],
  birthday: [
    { name: "Venue", value: 30, description: "Party location" },
    { name: "Food & Drinks", value: 35, description: "Catering, cake, and beverages" },
    { name: "Entertainment", value: 15, description: "Music, games, or performers" },
    { name: "Decor", value: 10, description: "Balloons, banners, and themed decorations" },
    { name: "Gifts", value: 5, description: "Party favors for guests" },
    { name: "Photography", value: 3, description: "Professional photos or photo booth" },
    { name: "Miscellaneous", value: 2, description: "Unexpected expenses" },
  ],
  conference: [
    { name: "Venue", value: 30, description: "Conference center or hotel" },
    { name: "Catering", value: 25, description: "Meals, coffee breaks, and refreshments" },
    { name: "Speakers", value: 20, description: "Keynote and session speakers" },
    { name: "Technology", value: 15, description: "AV equipment, streaming, and app development" },
    { name: "Marketing", value: 5, description: "Promotion and attendee acquisition" },
    { name: "Staff", value: 3, description: "Event coordinators and on-site support" },
    { name: "Miscellaneous", value: 2, description: "Unexpected expenses and contingency" },
  ],
  other: [
    { name: "Venue", value: 35, description: "Event location" },
    { name: "Catering", value: 30, description: "Food and beverages" },
    { name: "Entertainment", value: 15, description: "Music and activities" },
    { name: "Decor", value: 10, description: "Decorations and setup" },
    { name: "Staff", value: 5, description: "Event coordinators and helpers" },
    { name: "Marketing", value: 3, description: "Invitations and promotion" },
    { name: "Miscellaneous", value: 2, description: "Unexpected expenses" },
  ],
};

const BudgetPlanner = () => {
  const [budget, setBudget] = useState("");
  const [eventType, setEventType] = useState("wedding");
  const [guestCount, setGuestCount] = useState("");
  const [budgetBreakdown, setBudgetBreakdown] = useState(null);
  const [customAllocations, setCustomAllocations] = useState([...defaultAllocations.wedding]);
  const [totalPercentage, setTotalPercentage] = useState(100);
  const [step, setStep] = useState(1); // 1: Basic info, 2: Customization, 3: Results

  const handleAllocationChange = (index, newValue) => {
    const updated = [...customAllocations];
    updated[index].value = newValue;
    setCustomAllocations(updated);
    
    // Calculate total percentage
    const total = updated.reduce((sum, item) => sum + item.value, 0);
    setTotalPercentage(total);
  };

  const resetToDefaults = () => {
    setCustomAllocations([...defaultAllocations[eventType]]);
    setTotalPercentage(100);
  };

  const calculateBudget = () => {
    if (!budget || !guestCount) return;

    const totalBudget = Number.parseFloat(budget);
    const guests = Number.parseInt(guestCount);

    const breakdown = customAllocations.map(item => ({
      ...item,
      value: Math.round((item.value / 100) * totalBudget),
      perGuest: Math.round((item.value / 100) * totalBudget / guests),
    }));

    const perGuestCost = totalBudget / guests;

    setBudgetBreakdown({
      breakdown,
      totalBudget,
      perGuestCost: Math.round(perGuestCost),
      guests,
    });
    
    setStep(3); // Move to results step
  };

  const handleEventTypeChange = (newEventType) => {
    setEventType(newEventType);
    setCustomAllocations([...defaultAllocations[newEventType]]);
  };

  const formatIndianRupees = (value) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">
        Event Budget Planner
      </h2>
      
      {/* Progress Steps */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center">
          <div className={`flex flex-col items-center ${step >= 1 ? 'text-purple-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="text-sm mt-1">Basic Info</span>
          </div>
          <div className={`w-16 h-1 mx-2 ${step >= 2 ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
          <div className={`flex flex-col items-center ${step >= 2 ? 'text-purple-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="text-sm mt-1">Customize</span>
          </div>
          <div className={`w-16 h-1 mx-2 ${step >= 3 ? 'bg-purple-600' : 'bg-gray-300'}`}></div>
          <div className={`flex flex-col items-center ${step >= 3 ? 'text-purple-600' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
              3
            </div>
            <span className="text-sm mt-1">Results</span>
          </div>
        </div>
      </div>

      {/* Step 1: Basic Information */}
      {step === 1 && (
        <div className="mb-8 p-6 bg-purple-50 rounded-lg">
          <h3 className="text-xl font-semibold text-purple-800 mb-4">Event Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Type
              </label>
              <select
                value={eventType}
                onChange={(e) => handleEventTypeChange(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              >
                {eventTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Budget (₹)
              </label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Enter your total budget"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Guests
              </label>
              <input
                type="number"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="Enter number of guests"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={() => setStep(2)}
                disabled={!budget || !guestCount}
                className={`w-full p-3 rounded-md transition-colors font-medium ${
                  !budget || !guestCount
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                Customize Budget Allocation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Customization */}
      {step === 2 && (
        <div className="mb-6 p-6 bg-yellow-50 rounded-lg border border-yellow-200">
          <h3 className="text-xl font-semibold text-yellow-800 mb-4">
            Customize Budget Allocation
          </h3>
          <p className="text-sm text-yellow-700 mb-4">
            Adjust the percentages for each category. The total must equal 100%.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {customAllocations.map((item, index) => (
              <div key={index} className="flex flex-col p-4 bg-white rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    {item.name}
                  </label>
                  <div className="flex items-center">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={item.value}
                      onChange={(e) => handleAllocationChange(index, Number(e.target.value))}
                      className="w-16 p-2 border border-gray-300 rounded text-center"
                    />
                    <span className="ml-1 font-medium">%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.value}
                  onChange={(e) => handleAllocationChange(index, Number(e.target.value))}
                  className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            ))}
          </div>
          
          <div className="flex justify-between items-center mt-4 p-4 bg-white rounded-lg">
            <div className={`text-lg font-bold ${totalPercentage === 100 ? 'text-green-600' : 'text-red-600'}`}>
              Total: {totalPercentage}%
              {totalPercentage !== 100 && (
                <span className="text-sm font-normal ml-2">(Must equal 100%)</span>
              )}
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={resetToDefaults}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Reset to Defaults
              </button>
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Back
              </button>
              <button
                onClick={calculateBudget}
                disabled={totalPercentage !== 100}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  totalPercentage === 100 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Calculate Budget
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === 3 && budgetBreakdown && (
        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold text-purple-800">
              Budget Breakdown
            </h3>
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
            >
              Edit Allocation
            </button>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-purple-800 mb-4">
              Budget Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-md shadow-sm text-center">
                <p className="text-sm text-gray-500">Total Budget</p>
                <p className="text-2xl font-bold text-purple-700">
                  {formatIndianRupees(budgetBreakdown.totalBudget)}
                </p>
              </div>
              <div className="bg-white p-4 rounded-md shadow-sm text-center">
                <p className="text-sm text-gray-500">Number of Guests</p>
                <p className="text-2xl font-bold text-purple-700">
                  {budgetBreakdown.guests}
                </p>
              </div>
              <div className="bg-white p-4 rounded-md shadow-sm text-center">
                <p className="text-sm text-gray-500">Cost per Guest</p>
                <p className="text-2xl font-bold text-purple-700">
                  {formatIndianRupees(budgetBreakdown.perGuestCost)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-purple-800 mb-4">
                Budget Allocation
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={budgetBreakdown.breakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {budgetBreakdown.breakdown.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => formatIndianRupees(value)}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-purple-800 mb-4">
                Detailed Breakdown
              </h3>
              
              <div className="overflow-y-auto max-h-64">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Percentage
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {budgetBreakdown.breakdown.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-medium text-gray-900">
                            {item.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {item.description}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-gray-900 font-medium">
                          {item.value/(budgetBreakdown.totalBudget/100)}%
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-gray-900 font-medium">
                          {formatIndianRupees(item.value)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              Next Steps
            </h3>
            <ul className="list-disc list-inside text-blue-700 space-y-2">
              <li>Save or print this budget breakdown for reference</li>
              <li>Consider setting aside 5-10% of your budget for unexpected expenses</li>
              <li>Start booking vendors early to secure the best prices</li>
              <li>Review your budget regularly as you make planning decisions</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetPlanner;