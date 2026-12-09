import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Building2,
  Calendar,
  UserPlus,
  Sparkles,
  ArrowRight,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { getStudents } from "../services/StudentApi";

const DashBoard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getStudents()
      .then((data) => {
        if (active) setStudents(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Failed to load dashboard data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.title = `Dashboard | StudentMS (${students.length} Students)`;
  }, [students.length]);

  const stats = useMemo(() => {
    const total = students.length;
    const deptMap = {};
    let ageSum = 0;
    let ageCount = 0;

    students.forEach((s) => {
      const dept = (s.department || "Unassigned").trim();
      deptMap[dept] = (deptMap[dept] || 0) + 1;
      if (typeof s.age === "number" && !Number.isNaN(s.age)) {
        ageSum += s.age;
        ageCount += 1;
      }
    });

    const departments = Object.entries(deptMap)
      .map(([name, count]) => ({
        name,
        count,
        percent: total > 0 ? Math.round((count / total) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    const avgAge = ageCount > 0 ? (ageSum / ageCount).toFixed(1) : "—";
    const recent = [...students].reverse().slice(0, 5);

    return {
      total,
      departmentCount: departments.length,
      avgAge,
      departments,
      recent,
    };
  }, [students]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Overview of student records, departments, and quick actions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <Link
            to="/student"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            Manage Students
          </Link>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Total Students
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {loading ? "—" : stats.total}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Active registered records
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Departments
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Building2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {loading ? "—" : stats.departmentCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across all enrolled students
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Average Age
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {loading ? "—" : stats.avgAge}
          </p>
          <p className="mt-1 text-xs text-slate-500">Years (18–50 range)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-900">
              Department Distribution
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Student count breakdown by department
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-8 rounded-lg bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : stats.departments.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No department data available yet. Add students to see distribution.
            </div>
          ) : (
            <div className="space-y-4">
              {stats.departments.map((dept) => (
                <div key={dept.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {dept.name}
                    </span>
                    <span className="text-slate-500">
                      {dept.count} ({dept.percent}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                      style={{ width: `${dept.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Quick Actions
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-4">
              Jump directly to common tasks
            </p>
            <div className="space-y-2.5">
              <Link
                to="/student"
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <UserPlus className="h-4 w-4 text-indigo-600" />
                  Add or Edit Students
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/ai"
                className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  Ask Gemini AI Assistant
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Recent Students
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest student records in the system
            </p>
          </div>
          <Link
            to="/student"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading students...</div>
        ) : stats.recent.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No students found.{" "}
            <Link to="/student" className="text-indigo-600 font-medium hover:underline">
              Add your first student
            </Link>
            .
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-semibold">Name</th>
                  <th className="px-6 py-3 font-semibold">Email</th>
                  <th className="px-6 py-3 font-semibold">Department</th>
                  <th className="px-6 py-3 font-semibold">Age</th>
                  <th className="px-6 py-3 font-semibold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {stats.recent.map((student) => (
                  <tr key={student._id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-3.5 font-medium text-slate-900">
                      {student.name}
                    </td>
                    <td className="px-6 py-3.5 text-slate-600">{student.email}</td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                        {student.department}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-slate-600">{student.age}</td>
                    <td className="px-6 py-3.5 text-right">
                      <Link
                        to={`/student/${student._id}`}
                        className="text-indigo-600 hover:text-indigo-800 font-medium text-xs"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashBoard;
