import React, { useState, useEffect } from "react";
import {
  Target,
  Plus,
  Edit2,
  Trash2,
  DollarSign,
  TrendingUp,
  Award,
} from "lucide-react";
import { auth, db } from "../../firebaseConfig";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const SavingGoals = () => {
  const [goals, setGoals] = useState([]);
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    targetAmount: "",
    currentAmount: "",
    deadline: "",
    category: "",
    priority: "Medium",
  });

  // 🔹 Format Indian currency
  const formatIndianCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const categories = [
    "Wedding",
    "Corporate",
    "Personal",
    "Birthday",
    "Anniversary",
    "Conference",
    "Other",
  ];
  const priorities = ["Low", "Medium", "High"];

  // 🔹 Listen for auth state + Firestore goals in real-time
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const q = query(
          collection(db, "users", currentUser.uid, "savingGoals"),
          where("uid", "==", currentUser.uid)
        );
        const unsubscribeGoals = onSnapshot(q, (snapshot) => {
          const goalsList = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setGoals(goalsList);
        });
        return () => unsubscribeGoals();
      } else {
        setGoals([]);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // 🔹 Calculate monthly target
  const calculateMonthlyTarget = (target, current, deadline) => {
    const remaining = target - (current || 0);
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const monthsRemaining = Math.max(
      1,
      Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24 * 30))
    );
    return Math.ceil(remaining / monthsRemaining);
  };

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate - today;
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      targetAmount: "",
      currentAmount: "",
      deadline: "",
      category: "",
      priority: "Medium",
    });
    setShowForm(false);
    setEditingGoal(null);
  };

  // 🔹 Add or Edit Goal
  const handleSubmit = async () => {
    if (
      !formData.title ||
      !formData.targetAmount ||
      !formData.deadline ||
      !formData.category
    )
      return;

    const newGoal = {
      uid: user.uid,
      title: formData.title,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount || 0),
      deadline: formData.deadline,
      category: formData.category,
      priority: formData.priority,
      monthlyTarget: calculateMonthlyTarget(
        formData.targetAmount,
        formData.currentAmount,
        formData.deadline
      ),
    };

    try {
      if (editingGoal) {
        const docRef = doc(db, "users", user.uid, "savingGoals", editingGoal.id);
        await updateDoc(docRef, newGoal);
      } else {
        await addDoc(collection(db, "users", user.uid, "savingGoals"), newGoal);
      }
    } catch (err) {
      console.error("Error saving goal:", err);
    }

    resetForm();
  };

  const handleEdit = (goal) => {
    setFormData({
      title: goal.title,
      targetAmount: goal.targetAmount.toString(),
      currentAmount: goal.currentAmount.toString(),
      deadline: goal.deadline,
      category: goal.category,
      priority: goal.priority,
    });
    setEditingGoal(goal);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "users", user.uid, "savingGoals", id));
    } catch (err) {
      console.error("Error deleting goal:", err);
    }
  };

  // 🔹 Update saved amount (+/-)
  const updateProgress = async (id, amount) => {
    const goal = goals.find((g) => g.id === id);
    if (!goal) return;
    const updatedAmount = Math.max(0, goal.currentAmount + amount);

    try {
      const docRef = doc(db, "users", user.uid, "savingGoals", id);
      await updateDoc(docRef, { currentAmount: updatedAmount });
    } catch (err) {
      console.error("Error updating progress:", err);
    }
  };

  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const overallProgress =
    totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  if (!user) {
    return (
      <p className="text-center mt-6">
        Please <strong>login</strong> to manage your savings goals.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Target className="text-green-600" />
              Savings Goals
            </h1>
            <p className="text-gray-600 mt-2">
              Track and achieve your event funding goals
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            New Goal
          </button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-600 text-sm">Total Saved</p>
            <p className="text-2xl font-bold text-green-600">
              {formatIndianCurrency(totalSaved)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-600 text-sm">Total Target</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatIndianCurrency(totalTarget)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-600 text-sm">Overall Progress</p>
            <p className="text-2xl font-bold text-purple-600">
              {overallProgress.toFixed(1)}%
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-gray-600 text-sm">Active Goals</p>
            <p className="text-2xl font-bold text-orange-600">{goals.length}</p>
          </div>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {goals.map((goal) => {
            const progress = getProgressPercentage(
              goal.currentAmount,
              goal.targetAmount
            );
            const daysRemaining = getDaysRemaining(goal.deadline);
            const isOverdue = daysRemaining < 0;

            return (
              <div
                key={goal.id}
                className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  {/* Title + Priority */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {goal.title}
                      </h3>
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          goal.priority === "High"
                            ? "bg-red-100 text-red-800"
                            : goal.priority === "Medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {goal.priority} Priority
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(goal)}
                        className="text-blue-600 hover:bg-blue-50 p-1 rounded"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(goal.id)}
                        className="text-red-600 hover:bg-red-50 p-1 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">
                        {progress.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-300 ${
                          progress >= 100 ? "bg-green-500" : "bg-blue-500"
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Saved:</span>
                      <span className="font-medium">
                        {formatIndianCurrency(goal.currentAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Target:</span>
                      <span className="font-medium">
                        {formatIndianCurrency(goal.targetAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Remaining:</span>
                      <span className="font-medium">
                        {formatIndianCurrency(
                          goal.targetAmount - goal.currentAmount
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Target:</span>
                      <span className="font-medium">
                        {formatIndianCurrency(goal.monthlyTarget)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Deadline:</span>
                      <span
                        className={`font-medium ${
                          isOverdue ? "text-red-600" : "text-gray-900"
                        }`}
                      >
                        {isOverdue
                          ? `${Math.abs(daysRemaining)} days overdue`
                          : `${daysRemaining} days left`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{goal.category}</span>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-4 pt-4 border-t flex gap-2">
                    <button
                      onClick={() => updateProgress(goal.id, 1000)}
                      className="flex-1 bg-green-50 text-green-700 py-2 px-3 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
                    >
                      +₹1K
                    </button>
                    <button
                      onClick={() => updateProgress(goal.id, 5000)}
                      className="flex-1 bg-blue-50 text-blue-700 py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                    >
                      +₹5K
                    </button>
                    <button
                      onClick={() => updateProgress(goal.id, -1000)}
                      className="flex-1 bg-red-50 text-red-700 py-2 px-3 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                    >
                      -₹1K
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add/Edit Goal Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-4">
                  {editingGoal ? "Edit Goal" : "Create New Savings Goal"}
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Goal Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g., Wedding Venue Fund"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Target Amount
                      </label>
                      <input
                        type="number"
                        value={formData.targetAmount}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            targetAmount: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="500000"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Current Amount
                      </label>
                      <input
                        type="number"
                        value={formData.currentAmount}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            currentAmount: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Deadline
                    </label>
                    <input
                      type="date"
                      value={formData.deadline}
                      onChange={(e) =>
                        setFormData({ ...formData, deadline: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Priority
                      </label>
                      <select
                        value={formData.priority}
                        onChange={(e) =>
                          setFormData({ ...formData, priority: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      >
                        {priorities.map((priority) => (
                          <option key={priority} value={priority}>
                            {priority}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleSubmit}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      {editingGoal ? "Update Goal" : "Create Goal"}
                    </button>
                    <button
                      onClick={resetForm} // Fixed here to call onClose
                      className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>        
        )}
      </div>
    </div>
  );
};

export default SavingGoals;   