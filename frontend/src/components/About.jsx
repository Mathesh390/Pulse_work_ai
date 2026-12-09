import { GraduationCap, Sparkles, Database, ShieldCheck } from "lucide-react";

const About = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          About StudentMS
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          A focused, modern Student Management System built for clarity and speed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <GraduationCap className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Student Records
          </h2>
          <p className="text-sm text-slate-600">
            Create, search, filter, sort, update, and delete student records
            with instant validation and persistent storage.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Gemini AI &amp; Tamil Support
          </h2>
          <p className="text-sm text-slate-600">
            Integrated Gemini 3.5 AI Assistant supporting English, Tamil Unicode,
            and mixed Tamil-English queries.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Database className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Full-Stack Architecture
          </h2>
          <p className="text-sm text-slate-600">
            Powered by React, Tailwind CSS, Express.js, and MongoDB.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            Clean &amp; Reliable
          </h2>
          <p className="text-sm text-slate-600">
            Designed with responsive layouts, accessible controls, and clear
            error handling.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
