import { useState, useEffect } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Save, 
  Plus, 
  Trash2, 
  FileText,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Menu,
  X,
  Database,
  ExternalLink,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { REPORT_TEMPLATE, ReportData, Section, AuditQuestion } from "../data/reportTemplate";

export default function ReportEditor() {
  const [report, setReport] = useState<ReportData>(() => {
    try {
      const saved = localStorage.getItem("mystery-shopper-report");
      return saved ? JSON.parse(saved) : REPORT_TEMPLATE;
    } catch (e) {
      return REPORT_TEMPLATE;
    }
  });
  
  const [currentPage, setCurrentPage] = useState(0); // 0 is header, 1-11 are sections, 12 is summary
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'info' | 'warning'} | null>(null);

  // Detect if running inside an iframe (like AI Studio preview)
  const isInsideIframe = typeof window !== 'undefined' && window.self !== window.top;

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  useEffect(() => {
    try {
      localStorage.setItem("mystery-shopper-report", JSON.stringify(report));
    } catch (e) {
      console.warn("LocalStorage quota exceeded or restricted");
    }
  }, [report]);

  const totalPages = report.sections.length + 2; // Header + Sections + Summary

  const handleHeaderChange = (field: keyof ReportData["header"], value: string) => {
    setReport(prev => ({
      ...prev,
      header: { ...prev.header, [field]: value }
    }));
  };

  const handleScoreChange = (sectionIndex: number, questionId: string, score: number) => {
    setReport(prev => {
      const newSections = [...prev.sections];
      const question = newSections[sectionIndex].questions.find(q => q.id === questionId);
      if (question) {
        question.score = score;
      }
      return { ...prev, sections: newSections };
    });
  };

  const handleCommentChange = (sectionIndex: number, field: keyof Section["comments"], value: string) => {
    setReport(prev => {
      const newSections = [...prev.sections];
      newSections[sectionIndex].comments[field] = value;
      return { ...prev, sections: newSections };
    });
  };

  const handleFinalCommentsChange = (value: string) => {
    setReport(prev => ({ ...prev, finalComments: value }));
  };

  const calculateSectionScore = (section: Section) => {
    const scoredQuestions = section.questions.filter(q => q.score !== null);
    if (scoredQuestions.length === 0) return 0;
    const total = scoredQuestions.reduce((acc, q) => acc + (q.score || 0), 0);
    return (total / scoredQuestions.length).toFixed(1);
  };

  const getStatusColor = (score: number) => {
    if (score < 4) return "bg-red-50 text-red-700 border-red-200";
    if (score < 7) return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-[#E8F0E5] text-[#5A6355] border-[#D1CEC3]";
  };

  const getScoreColor = (score: number | null) => {
    if (score === null) return "bg-slate-100 text-slate-400";
    if (score < 4) return "bg-red-500 text-white";
    if (score < 7) return "bg-amber-500 text-white";
    return "bg-[#5A6355] text-white";
  };

  const handlePrint = () => {
    if (isInsideIframe) {
      setNotification({ 
        message: "PDF Export is restricted in the preview. Click 'Open in New Tab' at the top to enable printing.", 
        type: 'warning' 
      });
    } else {
      setNotification({ message: "Preparing PDF layout...", type: 'info' });
      setTimeout(() => window.print(), 300);
    }
  };

  const handleSave = () => {
    localStorage.setItem("mystery-shopper-report", JSON.stringify(report));
    setNotification({ message: "Report progress saved!", type: 'success' });
  };

  const handleDownloadBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `mystery_shopper_audit_${report.header.location || 'report'}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    setNotification({ message: "Backup file downloaded!", type: 'success' });
  };

  const resetReport = () => {
    if (confirm("Are you sure you want to reset the entire report? All progress will be lost.")) {
      setReport(REPORT_TEMPLATE);
      setCurrentPage(0);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] flex flex-col font-sans text-[#4A443F]">
      {/* Navigation Header */}
      <header className="bg-white/80 border-b border-[#E5E2D9] sticky top-0 z-40 px-4 py-3 flex items-center justify-between backdrop-blur print:hidden">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-[#F2F1ED] rounded-lg transition-colors md:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#5A6355] rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-serif italic text-lg text-[#5A6355] hidden sm:block">Mystery Shopper Audit</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isInsideIframe && (
            <a 
              href={window.location.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-white border border-[#E5E2D9] rounded-full text-[#5A6355] hover:bg-[#FDFCF8] transition-colors text-[10px] font-bold uppercase tracking-widest"
              title="Open in new window to enable PDF export"
            >
              <ExternalLink className="w-3 h-3" />
              <span className="hidden lg:inline">Open in New Tab</span>
            </a>
          )}
          <div className="hidden lg:flex items-center gap-1 px-3 text-[10px] font-bold text-[#8E8A82] uppercase tracking-tighter">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Auto-saving
          </div>
          <button 
            onClick={handleDownloadBackup}
            title="Download Data Backup"
            className="p-2 bg-white border border-[#E5E2D9] rounded-full text-[#8E8A82] hover:bg-[#FDFCF8] transition-colors"
          >
            <Database className="w-4 h-4" />
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E2D9] rounded-full text-[#4A443F] hover:bg-[#FDFCF8] transition-colors text-xs font-medium"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline tracking-widest uppercase">Save</span>
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-[#5A6355] rounded-full text-white hover:bg-[#4A4D45] transition-all text-xs font-medium shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline tracking-widest uppercase">Export PDF</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border max-w-md w-[90vw] md:w-auto ${
              notification.type === 'success' 
                ? 'bg-[#5A6355] border-[#E8F0E5] text-white' 
                : notification.type === 'warning'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-white border-[#E5E2D9] text-[#4A443F]'
            }`}
          >
            <div className="flex-shrink-0">
              {notification.type === 'success' ? (
                <Check className="w-5 h-5" />
              ) : notification.type === 'warning' ? (
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              ) : (
                <ExternalLink className="w-5 h-5 text-[#8E8A82]" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest leading-relaxed">
                {notification.message}
              </p>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="p-1 hover:bg-black/10 rounded-full transition-colors"
            >
              <X className="w-4 h-4 opacity-50" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside 
          className={`
            fixed inset-0 z-50 md:relative md:inset-auto md:z-0
            w-full md:w-64 bg-[#F2F1ED] border-r border-[#E5E2D9] 
            transition-transform duration-300 transform
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            ${!isSidebarOpen ? 'pointer-events-none md:pointer-events-auto' : ''}
            print:hidden
          `}
        >
          <div className="p-4 flex flex-col h-full">
            <div className="flex items-center justify-between md:hidden mb-4">
              <span className="font-bold text-[#5A6355] uppercase text-xs tracking-widest">Navigation</span>
              <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-3">
              <button 
                onClick={() => { setCurrentPage(0); setIsSidebarOpen(false); }}
                className={`w-full text-left px-3 py-4 rounded transition-all text-xs uppercase tracking-wider ${currentPage === 0 ? 'bg-white border border-[#E5E2D9] text-[#5A6355] font-bold shadow-sm' : 'hover:bg-[#EBE9E2] text-[#8E8A82]'}`}
              >
                01. Report Header
              </button>
              {report.sections.map((section, idx) => (
                <button 
                  key={section.id}
                  onClick={() => { setCurrentPage(idx + 1); setIsSidebarOpen(false); }}
                  className={`w-full text-left px-3 py-4 rounded transition-all text-xs uppercase tracking-wider ${currentPage === idx + 1 ? 'bg-white border border-[#E5E2D9] text-[#5A6355] font-bold shadow-sm' : 'hover:bg-[#EBE9E2] text-[#8E8A82]'}`}
                >
                  {String(section.id + 1).padStart(2, '0')}. {section.title.split('. ')[1]}
                </button>
              ))}
              <button 
                onClick={() => { setCurrentPage(report.sections.length + 1); setIsSidebarOpen(false); }}
                className={`w-full text-left px-3 py-4 rounded transition-all text-xs uppercase tracking-wider ${currentPage === report.sections.length + 1 ? 'bg-white border border-[#E5E2D9] text-[#5A6355] font-bold shadow-sm' : 'hover:bg-[#EBE9E2] text-[#8E8A82]'}`}
              >
                {String(report.sections.length + 2).padStart(2, '0')}. Performance Summary
              </button>
            </div>

            <div className="pt-4 border-t border-[#E5E2D9]">
              <button 
                onClick={resetReport}
                className="w-full flex items-center gap-2 px-3 py-2 text-[#8E8A82] hover:text-red-600 hover:bg-red-50 rounded transition-colors text-xs uppercase tracking-widest font-medium"
              >
                <Trash2 className="w-4 h-4" />
                Reset Report
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#F5F4F0] flex justify-center p-0 md:p-12">
          <div className="w-full max-w-4xl bg-white md:shadow-2xl md:border border-[#E5E2D9] flex flex-col min-h-screen md:min-h-0 print:shadow-none print:rounded-none">
            
            <div className="p-6 md:p-10 flex-1">
              <AnimatePresence mode="wait">
                {/* PAGE 0: HEADER */}
                {currentPage === 0 && (
                  <motion.div 
                    key="page-0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="text-center space-y-4">
                      <h1 className="text-4xl font-serif text-[#3A3530] tracking-tight">
                        Mystery Shopper Report (MSR)
                      </h1>
                      <p className="text-[#8E8A82] text-xs uppercase tracking-[0.2em] max-w-xl mx-auto">
                        FITTNESS Club Audit Operations & Quality Standards
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 bg-[#FAF9F6] p-10 rounded border border-[#E5E2D9]">
                      <div className="space-y-8">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Brand</label>
                          <input 
                            value={report.header.brand}
                            onChange={(e) => handleHeaderChange("brand", e.target.value)}
                            placeholder="Enter Brand Name"
                            className="w-full bg-white border border-[#E5E2D9] rounded p-3 text-sm focus:border-[#5A6355] outline-none transition-all placeholder:text-[#D1CEC3]"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Location</label>
                          <input 
                            value={report.header.location}
                            onChange={(e) => handleHeaderChange("location", e.target.value)}
                            placeholder="Enter Club Location"
                            className="w-full bg-white border border-[#E5E2D9] rounded p-3 text-sm focus:border-[#5A6355] outline-none transition-all placeholder:text-[#D1CEC3]"
                          />
                        </div>
                      </div>
                      <div className="space-y-8">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Audit Date</label>
                          <input 
                            type="date"
                            value={report.header.date}
                            onChange={(e) => handleHeaderChange("date", e.target.value)}
                            className="w-full bg-white border border-[#E5E2D9] rounded p-3 text-sm focus:border-[#5A6355] outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Auditor Name</label>
                          <input 
                            value={report.header.auditorName}
                            onChange={(e) => handleHeaderChange("auditorName", e.target.value)}
                            placeholder="Enter Your Name"
                            className="w-full bg-white border border-[#E5E2D9] rounded p-3 text-sm focus:border-[#5A6355] outline-none transition-all placeholder:text-[#D1CEC3]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-serif italic text-lg text-[#5A6355]">Scoring Key</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-5 bg-white border border-[#E5E2D9] rounded shadow-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-black tracking-widest rounded">1.0 - 3.9</span>
                            <span className="font-bold text-xs uppercase tracking-tighter text-red-700">Critical</span>
                          </div>
                          <p className="text-xs text-[#8E8A82]">Poor / Immediate attention required</p>
                        </div>
                        <div className="p-5 bg-white border border-[#E5E2D9] rounded shadow-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="px-2 py-0.5 bg-amber-500 text-white text-[10px] font-black tracking-widest rounded">4.0 - 6.9</span>
                            <span className="font-bold text-xs uppercase tracking-tighter text-amber-700">Improve</span>
                          </div>
                          <p className="text-xs text-[#8E8A82]">Average / Needs improvement</p>
                        </div>
                        <div className="p-5 bg-white border border-[#E5E2D9] rounded shadow-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="px-2 py-0.5 bg-[#5A6355] text-white text-[10px] font-black tracking-widest rounded">7.0 - 10</span>
                            <span className="font-bold text-xs uppercase tracking-tighter text-[#5A6355]">Strong</span>
                          </div>
                          <p className="text-xs text-[#8E8A82]">Strong / Brand standard</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#FAF9F6] p-8 rounded border border-[#E5E2D9] space-y-6">
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#5A6355]">Scoring Method</h4>
                        <p className="text-sm text-[#4A443F] leading-relaxed">
                          Every question is scored from 1 to 10. Each section is calculated by adding all scores together.
                          The final club score is the total sections scores divided by the total questions audited and the club percentage is then calculated.
                        </p>
                      </div>
                      <div className="space-y-3 pt-6 border-t border-[#E5E2D9]">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#5A6355]">Purpose</h4>
                        <p className="text-sm text-[#4A443F] leading-relaxed">
                          The purpose of a Mystery Shopper Report (MSR) is to independently verify the operational application of Standard Operating 
                          Procedures (SOP) and provide valuable feedback on the Member Journey within the business.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PAGES 1-11: SECTIONS */}
                {currentPage > 0 && currentPage <= report.sections.length && (
                  <motion.div 
                    key={`page-${currentPage}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">{report.sections[currentPage - 1].title}</h2>
                        <p className="text-slate-500 text-sm">Evaluate the criteria below from 1 to 10</p>
                      </div>
                      <div className={`px-4 py-2 rounded-xl border flex flex-col items-center ${getStatusColor(Number(calculateSectionScore(report.sections[currentPage - 1])))}`}>
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Section Score</span>
                        <span className="text-xl font-black">{calculateSectionScore(report.sections[currentPage - 1])}</span>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {report.sections[currentPage - 1].questions.map((q) => (
                        <div key={q.id} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-indigo-300 transition-all shadow-sm">
                          <div className="p-5 flex flex-col md:flex-row gap-6">
                            <div className="flex-1 space-y-3">
                              <div className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center text-[10px] font-bold">
                                  {q.id.split('.')[1]}
                                </span>
                                <h4 className="font-bold text-slate-800 leading-snug">{q.question}</h4>
                              </div>
                              <p className="text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex items-center gap-2">
                                <span className="font-bold text-indigo-400 uppercase tracking-tighter text-[9px]">Criteria:</span> {q.lookFor}
                              </p>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                                <div className={`p-3 rounded-xl border border-dashed text-xs ${q.score !== null && q.score < 4 ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200'}`}>
                                  <span className="block font-bold text-red-400 mb-1">RED (1-3)</span>
                                  {q.red}
                                </div>
                                <div className={`p-3 rounded-xl border border-dashed text-xs ${q.score !== null && q.score >= 4 && q.score < 7 ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'}`}>
                                  <span className="block font-bold text-amber-400 mb-1">AMBER (4-6)</span>
                                  {q.amber}
                                </div>
                                <div className={`p-3 rounded-xl border border-dashed text-xs ${q.score !== null && q.score >= 7 ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200'}`}>
                                  <span className="block font-bold text-green-400 mb-1">GREEN (7-10)</span>
                                  {q.green}
                                </div>
                              </div>
                            </div>

                            <div className="md:w-32 flex flex-col items-center justify-center gap-3 md:border-l border-slate-100 md:pl-6">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score</label>
                              <div className="flex flex-wrap md:flex-col items-center justify-center gap-2">
                                <input 
                                  type="number"
                                  min="1"
                                  max="10"
                                  value={q.score || ""}
                                  onChange={(e) => handleScoreChange(currentPage - 1, q.id, parseInt(e.target.value))}
                                  className={`
                                    w-16 h-16 text-center text-2xl font-black rounded-2xl border-2 outline-none transition-all
                                    ${q.score === null 
                                      ? "bg-slate-50 border-slate-200 focus:border-indigo-400" 
                                      : q.score < 4 
                                        ? "bg-red-50 border-red-400 text-red-600 focus:border-red-500" 
                                        : q.score < 7 
                                          ? "bg-amber-50 border-amber-400 text-amber-600 focus:border-amber-500"
                                          : "bg-green-50 border-green-400 text-green-600 focus:border-green-500"
                                    }
                                  `}
                                  placeholder="-"
                                />
                                <div className="flex gap-1 md:hidden">
                                  {[1, 4, 7, 10].map(s => (
                                    <button 
                                      key={s}
                                      onClick={() => handleScoreChange(currentPage - 1, q.id, s)}
                                      className={`px-2 py-1 text-[10px] font-bold rounded ${getScoreColor(s)}`}
                                    >
                                      {s}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-12 grid gap-8">
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-[#5A6355]">
                          <CheckCircle2 className="w-4 h-4" />
                          Best Observation
                        </h4>
                        <textarea 
                          value={report.sections[currentPage - 1].comments.bestObservation}
                          onChange={(e) => handleCommentChange(currentPage - 1, "bestObservation", e.target.value)}
                          placeholder="What went particularly well?"
                          className="w-full min-h-[120px] bg-white border border-[#E5E2D9] rounded p-4 focus:border-[#5A6355] outline-none transition-all resize-none shadow-inner text-sm"
                        />
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-[#8E8A82]">
                          <AlertTriangle className="w-4 h-4" />
                          Weakest Observation
                        </h4>
                        <textarea 
                          value={report.sections[currentPage - 1].comments.weakestObservation}
                          onChange={(e) => handleCommentChange(currentPage - 1, "weakestObservation", e.target.value)}
                          placeholder="Where was there room for improvement?"
                          className="w-full min-h-[120px] bg-white border border-[#E5E2D9] rounded p-4 focus:border-[#5A6355] outline-none transition-all resize-none shadow-inner text-sm"
                        />
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-red-600/70">
                          <XCircle className="w-4 h-4" />
                          Immediate Action Required
                        </h4>
                        <textarea 
                          value={report.sections[currentPage - 1].comments.immediateAction}
                          onChange={(e) => handleCommentChange(currentPage - 1, "immediateAction", e.target.value)}
                          placeholder="Urgent fixes needed..."
                          className="w-full min-h-[120px] bg-white border border-[#E5E2D9] rounded p-4 focus:border-red-400 outline-none transition-all resize-none shadow-inner text-sm"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PAGE 12: SUMMARY */}
                {currentPage === report.sections.length + 1 && (
                  <motion.div 
                    key="page-summary"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="text-center space-y-2 pb-10 border-b border-[#E5E2D9]">
                      <h2 className="text-3xl font-serif text-[#3A3530] tracking-tight">Audit Performance Summary</h2>
                      <p className="text-[#8E8A82] text-[10px] uppercase tracking-widest mt-1">Consolidated overview of all audit sections</p>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-12 px-6 py-2 text-[9px] font-black uppercase tracking-widest text-[#8E8A82]">
                        <div className="col-span-8">Audit Section</div>
                        <div className="col-span-2 text-center">Score</div>
                        <div className="col-span-2 text-center">Status</div>
                      </div>
                      <div className="space-y-2">
                        {report.sections.map((section) => {
                          const score = Number(calculateSectionScore(section));
                          return (
                            <div key={section.id} className="grid grid-cols-12 items-center bg-[#FAF9F6] p-4 border border-[#E5E2D9] rounded transition-colors hover:bg-white">
                              <div className="col-span-8 font-bold text-[#4A443F] text-sm">{section.title}</div>
                              <div className="col-span-2 text-center font-mono font-bold text-lg text-[#5A6355]">{score}</div>
                              <div className="col-span-2 flex justify-center">
                                <div className={`w-3 h-3 rounded-full ${score < 4 ? 'bg-red-500' : score < 7 ? 'bg-amber-500' : 'bg-[#5A6355]'}`}></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center p-12 bg-[#5A6355] rounded shadow-xl text-white border border-[#E5E2D9]/20">
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-70 mb-4">Final Cumulative Score</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-8xl font-serif italic">
                          {(report.sections.reduce((acc, s) => acc + Number(calculateSectionScore(s)), 0) / report.sections.length).toFixed(1)}
                        </span>
                        <span className="text-3xl font-serif italic opacity-50">/ 10</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#5A6355]">Final Auditor Comments</h3>
                      <textarea 
                        value={report.finalComments}
                        onChange={(e) => handleFinalCommentsChange(e.target.value)}
                        placeholder="Final summary of the audit experience..."
                        className="w-full min-h-[250px] bg-[#FAF9F6] border border-[#E5E2D9] rounded p-8 focus:border-[#5A6355] outline-none transition-all resize-none shadow-inner text-sm italic font-serif"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Navigation Controls */}
            <footer className="p-6 border-t border-[#E5E2D9] flex items-center justify-between bg-white print:hidden">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                disabled={currentPage === 0}
                className="flex items-center gap-2 px-6 py-2 text-[#8E8A82] hover:bg-[#F2F1ED] rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-[0.2em]"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              
              <div className="hidden md:flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <div 
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${i === currentPage ? 'w-10 bg-[#5A6355]' : 'w-4 bg-[#E5E2D9]'}`}
                  />
                ))}
              </div>

              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={currentPage === totalPages - 1}
                className="flex items-center gap-2 px-8 py-3 bg-[#4A443F] text-white hover:bg-[#3A3530] rounded shadow-md transition-all disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-[0.2em]"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </footer>
          </div>
        </main>
      </div>

      {/* PRINT-ONLY VIEW */}
      <div className="hidden print:block fixed inset-0 bg-white z-[9999]">
        <div className="p-12 space-y-12">
          {/* Print Header */}
          <div className="border-b-2 border-[#E5E2D9] pb-10 flex justify-between items-end">
            <div className="space-y-2 text-left">
              <h1 className="text-4xl font-serif italic text-[#3A3530] tracking-tight">Mystery Shopper Report</h1>
              <p className="text-[#5A6355] font-bold tracking-[0.3em] uppercase text-[10px]">FITTNESS Club Audit Operations</p>
            </div>
            <div className="text-right">
              <div className="text-[9px] font-black text-[#8E8A82] uppercase tracking-[0.2em] mb-1">Report Generation Date</div>
              <div className="font-mono text-sm font-bold text-[#4A443F]">{report.header.date || '---'}</div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-4 gap-8">
            <div className="p-5 bg-[#FAF9F6] border border-[#E5E2D9] rounded">
              <div className="text-[9px] font-black text-[#8E8A82] uppercase tracking-widest mb-1">Brand</div>
              <div className="font-bold text-[#4A443F] truncate">{report.header.brand || '---'}</div>
            </div>
            <div className="p-5 bg-[#FAF9F6] border border-[#E5E2D9] rounded">
              <div className="text-[9px] font-black text-[#8E8A82] uppercase tracking-widest mb-1">Location</div>
              <div className="font-bold text-[#4A443F] truncate">{report.header.location || '---'}</div>
            </div>
            <div className="p-5 bg-[#FAF9F6] border border-[#E5E2D9] rounded">
              <div className="text-[9px] font-black text-[#8E8A82] uppercase tracking-widest mb-1">Auditor</div>
              <div className="font-bold text-[#4A443F] truncate">{report.header.auditorName || '---'}</div>
            </div>
            <div className="p-5 bg-[#5A6355] text-white rounded flex flex-col items-center justify-center">
              <div className="text-[9px] font-black uppercase tracking-widest opacity-70 mb-1">Total Score</div>
              <div className="text-2xl font-serif italic font-bold">
                {(report.sections.reduce((acc, s) => acc + Number(calculateSectionScore(s)), 0) / report.sections.length).toFixed(1)}
              </div>
            </div>
          </div>

          {/* Section Breakdown for Print */}
          {report.sections.map((section) => (
            <div key={section.id} className="break-inside-avoid pt-16 space-y-6">
              <div className="flex items-end justify-between border-b border-[#E5E2D9] pb-2">
                <h2 className="text-2xl font-serif text-[#3A3530]">{section.id}. {section.title.split('. ')[1]}</h2>
                <div className="text-right">
                  <span className="text-[9px] font-black text-[#8E8A82] uppercase tracking-widest mr-3">Section Grade:</span>
                  <span className="text-xl font-bold font-serif italic text-[#5A6355]">{calculateSectionScore(section)}</span>
                </div>
              </div>
              
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#4A443F] text-white">
                    <th className="p-4 font-bold uppercase tracking-[0.2em] text-[9px]">Audit Question</th>
                    <th className="p-4 font-bold uppercase tracking-[0.2em] text-[9px] w-20 text-center">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {section.questions.map((q) => (
                    <tr key={q.id} className="border-b border-[#E5E2D9]">
                      <td className="p-4 align-top font-medium text-[#4A443F] leading-relaxed">{q.question}</td>
                      <td className="p-4 text-center align-top">
                        <span className={`inline-block w-8 h-8 leading-8 rounded font-bold font-mono ${q.score !== null ? (q.score < 4 ? 'bg-red-50 text-red-600' : q.score < 7 ? 'bg-amber-50 text-amber-600' : 'bg-[#E8F0E5] text-[#5A6355]') : 'bg-[#FAF9F6] text-[#D1CEC3]'}`}>
                          {q.score || '-'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="grid grid-cols-2 gap-8">
                <div className="p-6 bg-[#FAF9F6] border border-[#E5E2D9] rounded">
                  <h4 className="text-[9px] font-black text-[#5A6355] uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3" /> Best Observation
                  </h4>
                  <p className="text-[#4A443F] text-xs leading-relaxed italic">"{section.comments.bestObservation || "No qualitative feedback provided."}"</p>
                </div>
                <div className="p-6 bg-[#FAF9F6] border border-[#E5E2D9] rounded">
                  <h4 className="text-[9px] font-black text-red-600/70 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Urgent Remediation
                  </h4>
                  <p className="text-[#4A443F] text-xs leading-relaxed italic">"{section.comments.immediateAction || "Standard operations observed."}"</p>
                </div>
              </div>
            </div>
          ))}

          {/* Final Comments Page Break */}
          <div className="break-inside-avoid pt-16 space-y-8">
            <h2 className="text-3xl font-serif text-[#3A3530] border-b-2 border-[#3A3530] pb-4">Executive Summary & Conclusions</h2>
            <div className="p-10 bg-[#FAF9F6] rounded border border-[#E5E2D9] text-[#4A443F] leading-relaxed font-serif italic text-base min-h-[400px] shadow-inner">
              {report.finalComments || 'No overall audit summary was provided by the auditor.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
