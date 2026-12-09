const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
      <p>© {new Date().getFullYear()} Student Management System. All rights reserved.</p>
      <p>Built with React, Express &amp; Gemini AI</p>
    </footer>
  );
};

export default Footer;
