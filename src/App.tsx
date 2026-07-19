import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Terminal, 
  Database, 
  Code, 
  Copy, 
  Check, 
  ExternalLink, 
  ChevronRight, 
  HelpCircle, 
  Info, 
  Cpu, 
  FileText, 
  Youtube, 
  Download, 
  Award,
  Play,
  RotateCcw,
  CheckCircle,
  Hash
} from 'lucide-react';
import { BD_PLATFORMS, SUBJECTS_DATA, PYTHON_SCRAPER_CODE, NODE_SCRAPER_CODE } from './curriculumData';
import { SubjectDetails, ChapterDetails, PlatformConfig } from './types';

export default function App() {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('physics');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('motion');
  const [activeTab, setActiveTab] = useState<'dorks' | 'platforms' | 'schema' | 'code'>('dorks');
  const [codeLanguage, setCodeLanguage] = useState<'python' | 'nodejs'>('python');
  
  // Custom Google Dork builders
  const [dorkDomain, setDorkDomain] = useState<string>('.bd');
  const [dorkFileType, setDorkFileType] = useState<string>('pdf');
  const [dorkCustomTerm, setDorkCustomTerm] = useState<string>('সৃজনশীল');
  
  // Interactive previews
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState<Record<string, boolean>>({});

  const currentSubject = SUBJECTS_DATA.find(s => s.id === selectedSubjectId) || SUBJECTS_DATA[0];
  const currentChapter = currentSubject.chapters.find(c => c.id === selectedChapterId) || currentSubject.chapters[0] || currentSubject.chapters[0];

  // If chapter is not found on subject change, reset to first available chapter
  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    const sub = SUBJECTS_DATA.find(s => s.id === subjectId);
    if (sub && sub.chapters.length > 0) {
      setSelectedChapterId(sub.chapters[0].id);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const toggleAnswer = (id: string) => {
    setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleMcqSelect = (mcqId: string, optionIndex: number) => {
    if (mcqSubmitted[mcqId]) return;
    setMcqSelections(prev => ({ ...prev, [mcqId]: optionIndex }));
  };

  const submitMcq = (mcqId: string) => {
    setMcqSubmitted(prev => ({ ...prev, [mcqId]: true }));
  };

  const resetMcq = (mcqId: string) => {
    setMcqSubmitted(prev => ({ ...prev, [mcqId]: false }));
    setMcqSelections(prev => {
      const copy = { ...prev };
      delete copy[mcqId];
      return copy;
    });
  };

  // Generate a dynamic, highly target custom Google Dork link based on user selectors
  const generatedCustomDork = `site:${dorkDomain} "${currentSubject.nameBn}" "${currentChapter.nameBn}" "${dorkCustomTerm}" filetype:${dorkFileType}`;
  const customGoogleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(generatedCustomDork)}`;

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Header Banner */}
      <header className="border-b border-slate-800/80 bg-[#0c1020]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono tracking-wider uppercase mb-1">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Bangladeshi NCTB Ecosystem Scraper Engine v2.0
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white font-sans sm:text-3xl">
                SSC Science <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Velocity Scraper Architect</span>
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                High-velocity scraper configuration generator, advanced dorking vectors, and optimized database schemas for Bangladeshi Secondary School Certificate (SSC) Science content extraction.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 border border-slate-800">
                <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                Target Stream: Science Group
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-950/40 px-3 py-1.5 text-xs font-medium text-indigo-300 border border-indigo-900/50">
                <Award className="h-3.5 w-3.5 text-indigo-400" />
                Baseline: Absolute Scratch
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Workspace */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Subject & Chapter Navigator (3/12 wide) */}
          <section className="lg:col-span-3 space-y-6" id="navigation-sidebar">
            <div className="bg-[#0c1020]/60 backdrop-blur-md p-5 rounded-xl border border-slate-800/80 shadow-2xl space-y-5">
              
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <BookOpen className="h-3 w-3 text-indigo-400" />
                  1. Select Science Subject
                </h3>
                <div className="space-y-1">
                  {SUBJECTS_DATA.map((subj) => (
                    <button
                      key={subj.id}
                      onClick={() => handleSubjectChange(subj.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-all duration-150 flex items-center justify-between border ${
                        selectedSubjectId === subj.id
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium shadow-[0_0_15px_rgba(99,102,241,0.25)] border-indigo-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-100 border-transparent'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-sans font-medium">{subj.nameEn}</span>
                        <span className={`text-[10px] ${selectedSubjectId === subj.id ? 'text-indigo-200' : 'text-slate-500'}`}>
                          {subj.nameBn} • Code: {subj.code}
                        </span>
                      </div>
                      <ChevronRight className={`h-4 w-4 transition-transform ${selectedSubjectId === subj.id ? 'translate-x-1 text-white' : 'text-slate-600 opacity-40'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Hash className="h-3 w-3 text-indigo-400" />
                  2. Select Targeted Chapter
                </h3>
                <div className="space-y-1">
                  {currentSubject.chapters.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-all duration-150 flex items-center gap-2 border ${
                        selectedChapterId === ch.id
                          ? 'bg-slate-800/60 text-white font-semibold border-l-4 border-indigo-500 border-slate-700/50'
                          : 'text-slate-400 hover:bg-slate-800/30 hover:text-slate-100 border-transparent'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mb-0.5">
                          <span>Chapter {ch.chapterNumber}</span>
                        </div>
                        <p className="font-sans text-xs font-medium truncate text-slate-200">{ch.nameBn}</p>
                        <p className="text-[10px] text-slate-500 truncate">{ch.nameEn}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Crash-Course Quick Specs Box */}
              <div className="p-4 bg-amber-950/20 rounded-lg border border-amber-900/40 text-xs">
                <div className="flex gap-2 text-amber-400 font-semibold mb-1.5 items-center">
                  <Info className="h-4 w-4 text-amber-500 flex-shrink-0" />
                  <span>Velocity Target Specs:</span>
                </div>
                <ul className="space-y-1.5 text-slate-400 list-disc list-inside">
                  <li>Prioritizes <strong className="text-slate-200">10-minute</strong> concept breakdowns.</li>
                  <li>Instant formula matrices for quick memorization.</li>
                  <li>Focused board exams (<strong className="text-slate-200">2019-2026</strong>) targeting maximum score density.</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Right Column: Dynamic Playground workspace (9/12 wide) */}
          <section className="lg:col-span-9 space-y-6">
            
            {/* Nav Tabs */}
            <div className="flex border-b border-slate-800 bg-[#0c1020]/60 px-2 pt-2 rounded-t-xl border-x border-t">
              <button
                onClick={() => setActiveTab('dorks')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === 'dorks'
                    ? 'border-indigo-500 text-indigo-400 bg-slate-800/30'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                }`}
              >
                <Search className="h-4 w-4" />
                Query Dork Builder
              </button>
              
              <button
                onClick={() => setActiveTab('platforms')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === 'platforms'
                    ? 'border-indigo-500 text-indigo-400 bg-slate-800/30'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                }`}
              >
                <Youtube className="h-4 w-4" />
                Target Platforms ({BD_PLATFORMS.length})
              </button>
              
              <button
                onClick={() => setActiveTab('schema')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === 'schema'
                    ? 'border-indigo-500 text-indigo-400 bg-slate-800/30'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                }`}
              >
                <Database className="h-4 w-4" />
                Parsed Database JSON
              </button>

              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === 'code'
                    ? 'border-indigo-500 text-indigo-400 bg-slate-800/30'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                }`}
              >
                <Code className="h-4 w-4" />
                Scraper Scripts
              </button>
            </div>

            {/* Tab Contents */}
            <div className="bg-[#0c1020]/40 border-x border-b border-slate-800 rounded-b-xl shadow-2xl overflow-hidden p-6 backdrop-blur-sm">
              
              {/* TAB 1: GOOGLE DORKS */}
              {activeTab === 'dorks' && (
                <div className="space-y-6 animate-fadeIn">
                  
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2 font-sans">
                      <Search className="h-5 w-5 text-indigo-400" />
                      Dynamic Google Dorking Vector Generator
                    </h2>
                    <p className="text-slate-400 text-xs mt-1">
                      Google Dorking utilizes specific keywords and operators to discover unprotected raw files, scanned guides, and unindexed public textbook directories.
                    </p>
                  </div>

                  {/* Interactively Generated Dork Section */}
                  <div className="bg-[#0c1020]/80 p-5 rounded-lg border border-slate-800/80 space-y-4 shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                        Live Compiled Google Dork
                      </span>
                      <span className="text-[10px] px-2.5 py-0.5 rounded bg-indigo-950/40 text-indigo-300 border border-indigo-900/40 font-mono">
                        Active Chapter: {currentChapter.nameEn}
                      </span>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 items-end">
                      <div className="flex-1 w-full space-y-1">
                        <label className="text-xs font-mono text-slate-400">Domain Restriction (e.g. .bd, drive.google.com)</label>
                        <input
                          type="text"
                          value={dorkDomain}
                          onChange={(e) => setDorkDomain(e.target.value)}
                          placeholder="e.g. .bd or drive.google.com"
                          className="w-full bg-[#070a13] text-sm border border-slate-800 rounded px-3 py-1.5 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono text-slate-200"
                        />
                      </div>

                      <div className="w-full md:w-36 space-y-1">
                        <label className="text-xs font-mono text-slate-400">Filetype Ext</label>
                        <select
                          value={dorkFileType}
                          onChange={(e) => setDorkFileType(e.target.value)}
                          className="w-full bg-[#070a13] text-sm border border-slate-800 rounded px-3 py-1.5 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono text-slate-200"
                        >
                          <option value="pdf">pdf</option>
                          <option value="xlsx">xlsx</option>
                          <option value="docx">docx</option>
                          <option value="zip">zip</option>
                        </select>
                      </div>

                      <div className="flex-1 w-full space-y-1">
                        <label className="text-xs font-mono text-slate-400">Target Terms / Operators</label>
                        <input
                          type="text"
                          value={dorkCustomTerm}
                          onChange={(e) => setDorkCustomTerm(e.target.value)}
                          placeholder="e.g. জ্ঞানমূলক or সৃজনশীল"
                          className="w-full bg-[#070a13] text-sm border border-slate-800 rounded px-3 py-1.5 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono text-slate-200"
                        />
                      </div>
                    </div>

                    {/* Output Box */}
                    <div className="bg-slate-950 p-4 rounded-md border border-slate-800/80 font-mono text-xs text-slate-200 flex items-center justify-between gap-4 mt-2 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
                      <span className="break-all select-all text-indigo-300">{generatedCustomDork}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => copyToClipboard(generatedCustomDork, 'custom-dork')}
                          className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-all hover:shadow-[0_0_12px_rgba(99,102,241,0.2)]"
                          title="Copy to clipboard"
                        >
                          {copiedText === 'custom-dork' ? <Check className="h-4 w-4 text-emerald-400 animate-scaleIn" /> : <Copy className="h-4 w-4" />}
                        </button>
                        <a
                          href={customGoogleSearchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-all hover:shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                          title="Launch search query in Google"
                        >
                          <ExternalLink className="h-4 w-4 text-sky-400" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Pre-Engineered Dork Vector Library */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide font-mono">
                      Pre-Engineered Board & Suggestion Dorks
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentChapter.suggestedDorks?.map((dorkItem, i) => {
                        const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(dorkItem.query)}`;
                        return (
                          <div key={i} className="border border-slate-800/80 p-4 rounded-lg bg-[#0c1020]/40 hover:border-slate-700 transition-all shadow-md flex flex-col justify-between space-y-3">
                            <div>
                              <span className="text-[10px] font-mono bg-amber-950/40 text-amber-300 border border-amber-900/50 px-2 py-0.5 rounded">
                                {dorkItem.label}
                              </span>
                              <p className="text-xs font-mono text-slate-300 mt-2 break-words leading-relaxed select-all">
                                {dorkItem.query}
                              </p>
                            </div>
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-850">
                              <button
                                onClick={() => copyToClipboard(dorkItem.query, `preset-dork-${i}`)}
                                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-300 font-medium px-2 py-1 rounded hover:bg-slate-800/40"
                              >
                                {copiedText === `preset-dork-${i}` ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-400" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                              <a
                                href={googleUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-medium px-2 py-1 rounded hover:bg-sky-950/20"
                              >
                                Run Query
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: TARGET PLATFORMS */}
              {activeTab === 'platforms' && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Youtube className="h-5 w-5 text-indigo-400" />
                      Bangladeshi Target Platforms & Parser Recipes
                    </h2>
                    <p className="text-slate-400 text-xs mt-1">
                      Scraping footprints, HTML structure selectors, and programmatic paths to automate resources from official and popular portals.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {BD_PLATFORMS.map((platform, i) => (
                      <div key={i} className="border border-slate-800/80 rounded-lg overflow-hidden bg-[#0c1020]/40 shadow-lg">
                        <div className="bg-[#0f1426]/90 border-b border-slate-800/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              platform.category === 'Textbooks' ? 'bg-indigo-950/60 text-indigo-300 border border-indigo-900/40' :
                              platform.category === 'Video Playlists' ? 'bg-rose-950/60 text-rose-300 border border-rose-900/40' :
                              'bg-amber-950/60 text-amber-300 border border-amber-900/40'
                            }`}>
                              {platform.category}
                            </span>
                            <h3 className="text-sm font-semibold text-slate-100">{platform.name}</h3>
                          </div>
                          
                          <a
                            href={platform.footprint}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-medium"
                          >
                            Target URL
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>

                        <div className="p-4 space-y-4">
                          <div className="text-xs text-slate-350 flex items-start gap-1.5 bg-slate-950/40 p-2.5 rounded border border-slate-800/60">
                            <Info className="h-4 w-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                            <span><strong>Parsing Footprint/Note:</strong> {platform.note}</span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            {/* Selector Map */}
                            <div className="space-y-2">
                              <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                                Required CSS Selectors
                              </h4>
                              <div className="bg-slate-950 p-3 rounded border border-slate-800/60 text-xs font-mono text-slate-300 space-y-1.5 shadow-inner">
                                <div><span className="text-purple-400">Container:</span> <span className="text-emerald-400">"{platform.selectors.container}"</span></div>
                                <div><span className="text-purple-400">Item:</span> <span className="text-emerald-400">"{platform.selectors.item}"</span></div>
                                <div><span className="text-purple-400">Title:</span> <span className="text-emerald-400">"{platform.selectors.title}"</span></div>
                                <div><span className="text-purple-405">Info:</span> <span className="text-emerald-400">"{platform.selectors.description}"</span></div>
                                {platform.selectors.downloadLink && (
                                  <div><span className="text-pink-400">Download Link:</span> <span className="text-emerald-400">"{platform.selectors.downloadLink}"</span></div>
                                )}
                              </div>
                            </div>

                            {/* Node.js parsing sample */}
                            <div className="space-y-2">
                              <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                                Cheerio Scraping Execution Pattern
                              </h4>
                              <div className="bg-slate-950 p-3 rounded border border-slate-800/60 text-[11px] font-mono text-slate-400 overflow-x-auto whitespace-pre shadow-inner">
{`const $ = cheerio.load(html);
$('${platform.selectors.container}').each((i, el) => {
  const item = $(el).find('${platform.selectors.item}');
  const title = $(el).find('${platform.selectors.title}').text().trim();
  const meta = $(el).find('${platform.selectors.description}').text().trim();
});`}
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* TAB 3: PARSED DATABASE SCHEMA / VISUALIZER */}
              {activeTab === 'schema' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Database className="h-5 w-5 text-indigo-400" />
                        Target JSON Schema & Live Localized DB Record
                      </h2>
                      <p className="text-slate-400 text-xs mt-1">
                        How your raw scraped data parses down into normalized, high-yield database objects for the student client.
                      </p>
                    </div>

                    <button
                      onClick={() => copyToClipboard(JSON.stringify(currentChapter, null, 2), 'schema-json')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 text-white px-3.5 py-2 text-xs font-medium hover:bg-indigo-500 transition-all hover:shadow-[0_0_12px_rgba(99,102,241,0.3)]"
                    >
                      {copiedText === 'schema-json' ? (
                        <>
                           <Check className="h-4 w-4 text-emerald-400" />
                           Copied JSON Output!
                        </>
                      ) : (
                        <>
                           <Copy className="h-4 w-4" />
                           Copy parsed schema for DB seeding
                        </>
                      )}
                    </button>
                  </div>

                  {/* Split visual: Left: JSON preview, Right: Formatted Visual Render of curriculum data */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                    
                    {/* JSON Schema Definition */}
                    <div className="xl:col-span-5 space-y-4">
                      <div className="border border-slate-800/80 rounded-lg overflow-hidden flex flex-col h-[500px] shadow-lg">
                        <div className="bg-[#0f1426] px-4 py-2 border-b border-slate-800/80 flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-slate-400">
                            Parsed DB Schema Format
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            TypeScript Mapping
                          </span>
                        </div>
                        <div className="flex-1 bg-slate-950 p-4 overflow-y-auto font-mono text-[11px] text-slate-350 scrollbar-thin">
                          <pre className="text-emerald-400">{JSON.stringify(currentChapter, null, 2)}</pre>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Live Content Simulation */}
                    <div className="xl:col-span-7 space-y-6">
                      
                      {/* Live Header */}
                      <div className="bg-[#0c1020]/80 border border-slate-800/80 p-4 rounded-lg flex items-center justify-between shadow-md">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-indigo-400">Simulating Loaded Student Course Component</span>
                          <h4 className="text-sm font-bold text-white">
                            {currentSubject.nameEn} • Chapter {currentChapter.chapterNumber}: {currentChapter.nameBn} ({currentChapter.nameEn})
                          </h4>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 text-[10px] border border-emerald-900/50 font-mono">
                          Live Render Active
                        </span>
                      </div>

                      {/* 1. Formulas Block */}
                      {currentChapter.formulas && currentChapter.formulas.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                            <FileText className="h-3.5 w-3.5 text-indigo-400" />
                            High-Velocity Formula Cheat Sheet (1-page study style)
                          </h4>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {currentChapter.formulas.map((formula, idx) => (
                              <div key={idx} className="border border-slate-800 p-3 rounded bg-[#0c1020]/40 hover:bg-[#0c1020]/80 transition-colors shadow-sm">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-xs font-bold text-slate-200">{formula.name}</span>
                                  <span className="text-[10px] text-slate-500 font-mono">ID: formula-{idx}</span>
                                </div>
                                <div className="bg-slate-950 p-2 rounded border border-slate-800/80 text-center font-mono text-sm text-indigo-300 my-2 font-bold select-all shadow-inner">
                                  {formula.latex}
                                </div>
                                <div className="text-[10px] text-slate-400 space-y-0.5 font-mono">
                                  {formula.variables.map((v, i) => (
                                    <div key={i}>{v}</div>
                                  ))}
                                </div>
                                <p className="text-[10px] text-slate-400 mt-2 italic">
                                  <strong>Use case:</strong> {formula.useCase}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 2. Gyanmulok Portion */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                          <HelpCircle className="h-3.5 w-3.5 text-indigo-400" />
                          Gyanmulok (Knowledge-based 1 mark) QA Array
                        </h4>

                        <div className="space-y-2">
                          {currentChapter.gyanmulok.map((qa) => (
                            <div key={qa.id} className="border border-slate-800 rounded overflow-hidden shadow-sm bg-[#0c1020]/30">
                              <div className="p-3 bg-[#0d1326]/60 flex items-center justify-between gap-4">
                                <div className="space-y-0.5">
                                  <span className="text-[9px] font-mono bg-emerald-950/40 text-emerald-300 border border-emerald-900/50 px-1.5 py-0.5 rounded">
                                    {qa.frequency}
                                  </span>
                                  <p className="text-xs font-bold text-slate-100 mt-1">{qa.questionBn}</p>
                                  <p className="text-[10px] text-slate-400 italic">{qa.questionEn}</p>
                                </div>
                                <button
                                  onClick={() => toggleAnswer(qa.id)}
                                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-mono transition-colors flex-shrink-0"
                                >
                                  {revealedAnswers[qa.id] ? 'Hide Answer' : 'Show Answer'}
                                </button>
                              </div>
                              
                              <AnimatePresence>
                                {revealedAnswers[qa.id] && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="bg-emerald-950/20 border-t border-emerald-900/50 p-3 text-xs text-emerald-300 leading-relaxed font-sans"
                                  >
                                    <strong>উত্তর:</strong> {qa.answerBn}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3. Anudhabonmulok Portion */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                          <HelpCircle className="h-3.5 w-3.5 text-indigo-400" />
                          Anudhabonmulok (Comprehension-based 2 marks) QA Array
                        </h4>

                        <div className="space-y-2">
                          {currentChapter.anudhabonmulok.map((qa) => (
                            <div key={qa.id} className="border border-slate-800 rounded overflow-hidden shadow-sm bg-[#0c1020]/30">
                              <div className="p-3 bg-[#0d1326]/60 flex items-center justify-between gap-4">
                                <div className="space-y-0.5">
                                  <span className="text-[9px] font-mono bg-indigo-950/40 text-indigo-300 border border-indigo-900/50 px-1.5 py-0.5 rounded">
                                    {qa.frequency}
                                  </span>
                                  <p className="text-xs font-bold text-slate-100 mt-1">{qa.questionBn}</p>
                                  <p className="text-[10px] text-slate-400 italic">{qa.questionEn}</p>
                                </div>
                                <button
                                  onClick={() => toggleAnswer(qa.id)}
                                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-mono transition-colors flex-shrink-0"
                                >
                                  {revealedAnswers[qa.id] ? 'Hide Answer' : 'Show Answer'}
                                </button>
                              </div>
                              
                              <AnimatePresence>
                                {revealedAnswers[qa.id] && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="bg-indigo-950/20 border-t border-indigo-900/50 p-3 text-xs text-indigo-300 leading-relaxed font-sans"
                                  >
                                    <strong>উত্তর:</strong> {qa.answerBn}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 4. CQ Portion */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-indigo-400" />
                          Creative Question (Srijonshil - 10 marks) Array
                        </h4>

                        <div className="space-y-4">
                          {currentChapter.cqs.map((cq) => (
                            <div key={cq.id} className="border border-slate-800 rounded bg-[#0c1020]/40 overflow-hidden p-4 space-y-3 shadow-lg animate-fadeIn">
                              <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                                <span className="text-[10px] font-mono font-bold bg-amber-950/40 text-amber-300 border border-amber-900/50 px-2 py-0.5 rounded">
                                  {cq.boardFrequency}
                                </span>
                                <span className="text-[10px] text-slate-500 font-mono">CQ Template ID: {cq.id}</span>
                              </div>

                              <div className="p-3 bg-slate-950 border border-slate-850 rounded text-xs space-y-1.5 leading-relaxed">
                                <strong className="text-indigo-400 font-bold">উদ্দীপক (Stimulus):</strong>
                                <p className="text-slate-200 font-medium">{cq.stimulusBn}</p>
                                <p className="text-slate-500 italic text-[11px] border-t border-slate-900 pt-1">{cq.stimulusEn}</p>
                              </div>

                              {/* CQ Parts (a, b, c, d) */}
                              <div className="space-y-3.5 pt-2">
                                
                                {/* a */}
                                <div className="text-xs space-y-1">
                                  <div className="flex items-start gap-1 justify-between">
                                    <div className="flex gap-1.5 font-sans">
                                      <span className="font-bold text-white font-mono">ক)</span>
                                      <div>
                                        <p className="text-slate-200 font-medium">{cq.qA.q}</p>
                                        <p className="text-slate-400 text-[10px] italic">{cq.qA.qEn}</p>
                                      </div>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1 py-0.2 rounded font-bold">[১]</span>
                                  </div>
                                  <p className="text-[10px] text-amber-300 bg-amber-950/20 p-2 rounded border border-amber-900/50 leading-relaxed font-sans">
                                    <strong>দ্রুত সমাধানের উত্তর-সূত্র:</strong> {cq.qA.ansHintBn}
                                  </p>
                                </div>

                                {/* b */}
                                <div className="text-xs space-y-1">
                                  <div className="flex items-start gap-1 justify-between">
                                    <div className="flex gap-1.5 font-sans">
                                      <span className="font-bold text-white font-mono">খ)</span>
                                      <div>
                                        <p className="text-slate-200 font-medium">{cq.qB.q}</p>
                                        <p className="text-slate-400 text-[10px] italic">{cq.qB.qEn}</p>
                                      </div>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1 py-0.2 rounded font-bold">[২]</span>
                                  </div>
                                  <p className="text-[10px] text-amber-300 bg-amber-950/20 p-2 rounded border border-amber-900/50 leading-relaxed font-sans">
                                    <strong>দ্রুত সমাধানের উত্তর-সূত্র:</strong> {cq.qB.ansHintBn}
                                  </p>
                                </div>

                                {/* c */}
                                <div className="text-xs space-y-1">
                                  <div className="flex items-start gap-1 justify-between">
                                    <div className="flex gap-1.5 font-sans">
                                      <span className="font-bold text-white font-mono">গ)</span>
                                      <div>
                                        <p className="text-slate-200 font-medium">{cq.qC.q}</p>
                                        <p className="text-slate-400 text-[10px] italic">{cq.qC.qEn}</p>
                                      </div>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1 py-0.2 rounded font-bold">[৩]</span>
                                  </div>
                                  <div className="bg-sky-950/20 p-2.5 rounded border border-sky-900/50 space-y-1 text-[10px] font-sans">
                                    <div><span className="font-mono bg-sky-900/40 text-sky-300 px-1.5 py-0.2 rounded font-bold">ব্যবহৃত সূত্র:</span> <code className="font-mono bg-slate-950 px-1 py-0.2 border border-slate-800 rounded text-sky-400 font-bold">{cq.qC.formulaUsed}</code></div>
                                    <p className="text-slate-300 leading-relaxed"><strong>সমাধানের ইঙ্গিত:</strong> {cq.qC.ansHintBn}</p>
                                  </div>
                                </div>

                                {/* d */}
                                <div className="text-xs space-y-1">
                                  <div className="flex items-start gap-1 justify-between">
                                    <div className="flex gap-1.5 font-sans">
                                      <span className="font-bold text-white font-mono">ঘ)</span>
                                      <div>
                                        <p className="text-slate-200 font-medium">{cq.qD.q}</p>
                                        <p className="text-slate-400 text-[10px] italic">{cq.qD.qEn}</p>
                                      </div>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1 py-0.2 rounded font-bold">[৪]</span>
                                  </div>
                                  <div className="bg-violet-950/20 p-2.5 rounded border border-violet-900/50 space-y-1 text-[10px] font-sans">
                                    <div><span className="font-mono bg-violet-900/40 text-violet-300 px-1.5 py-0.2 rounded font-bold">ব্যবহৃত সূত্র:</span> <code className="font-mono bg-slate-950 px-1 py-0.2 border border-slate-800 rounded text-violet-400 font-bold">{cq.qD.formulaUsed}</code></div>
                                    <p className="text-slate-300 leading-relaxed"><strong>সমাধানের ইঙ্গিত:</strong> {cq.qD.ansHintBn}</p>
                                  </div>
                                </div>

                              </div>

                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 5. MCQ Test Bank */}
                      {currentChapter.mcqs && currentChapter.mcqs.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                            <CheckCircle className="h-3.5 w-3.5" />
                            Rapid-Fire MCQ Array Test Engine
                          </h4>

                          <div className="space-y-4">
                            {currentChapter.mcqs.map((mcq) => {
                              const selectedIndex = mcqSelections[mcq.id];
                              const isSubmitted = mcqSubmitted[mcq.id];
                              const isCorrect = selectedIndex === mcq.correctIndex;

                              return (
                                <div key={mcq.id} className="border border-slate-800 p-4 rounded bg-[#0c1020]/40 space-y-3 shadow-md animate-fadeIn">
                                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                                    <span>MCQ ID: {mcq.id}</span>
                                    <span>Correct Option: Option {mcq.correctIndex + 1}</span>
                                  </div>
                                  
                                  <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-100">{mcq.questionBn}</p>
                                    <p className="text-[10px] text-slate-400 italic">{mcq.questionEn}</p>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {mcq.options.map((option, oIdx) => {
                                      let optionStyle = 'border-slate-800 hover:bg-[#0c1020]/80 text-slate-300 bg-transparent';
                                      if (selectedIndex === oIdx) {
                                        optionStyle = 'border-indigo-500 bg-[#1e1b4b] text-indigo-200 font-medium shadow-[0_0_12px_rgba(99,102,241,0.25)]';
                                      }
                                      if (isSubmitted) {
                                        if (oIdx === mcq.correctIndex) {
                                          optionStyle = 'border-emerald-500 bg-emerald-950/40 text-emerald-300 font-bold';
                                        } else if (selectedIndex === oIdx) {
                                          optionStyle = 'border-rose-500 bg-rose-950/40 text-rose-300 line-through';
                                        } else {
                                          optionStyle = 'border-slate-900 text-slate-500 opacity-60 bg-transparent';
                                        }
                                      }

                                      return (
                                        <button
                                          key={oIdx}
                                          disabled={isSubmitted}
                                          onClick={() => handleMcqSelect(mcq.id, oIdx)}
                                          className={`text-left px-3.5 py-2.5 rounded text-xs border transition-all ${optionStyle}`}
                                        >
                                          <span className="font-mono font-bold mr-1.5">{String.fromCharCode(65 + oIdx)})</span>
                                          {option}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  <div className="flex items-center justify-between pt-2">
                                    {selectedIndex !== undefined && !isSubmitted && (
                                      <button
                                        onClick={() => submitMcq(mcq.id)}
                                        className="inline-flex items-center gap-1.5 rounded bg-indigo-600 text-white px-3 py-1.5 text-xs font-medium hover:bg-indigo-500 transition-all hover:shadow-[0_0_12px_rgba(99,102,241,0.25)]"
                                      >
                                        Submit Answer
                                      </button>
                                    )}

                                    {isSubmitted && (
                                      <div className="flex items-center gap-2">
                                        <span className={`text-xs font-bold ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                                          {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                                        </span>
                                        <button
                                          onClick={() => resetMcq(mcq.id)}
                                          className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                                          title="Reset question"
                                        >
                                          <RotateCcw className="h-3.5 w-3.5" />
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  {isSubmitted && (
                                    <div className="p-3 bg-slate-950 border border-slate-850 rounded text-[10px] text-slate-400 leading-relaxed shadow-inner">
                                      <strong>ব্যাখ্যা (Explanation):</strong> {mcq.explanationBn}
                                    </div>
                                  )}

                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                    </div>

                  </div>
                </div>
              )}

              {/* TAB 4: SCRAPER SCRIPTS */}
              {activeTab === 'code' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950 flex items-center gap-2">
                        <Terminal className="h-5 w-5 text-zinc-700" />
                        Programmatic Scraper Code Generation
                      </h2>
                      <p className="text-zinc-500 text-xs mt-1">
                        Deploy these production-ready scraper codes locally to dump the parsed NCTB directories directly to JSON payloads.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 border border-zinc-200 rounded p-1 bg-zinc-50">
                      <button
                        onClick={() => setCodeLanguage('python')}
                        className={`px-3 py-1 text-xs rounded transition-all font-semibold ${
                          codeLanguage === 'python' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        Python (BS4)
                      </button>
                      <button
                        onClick={() => setCodeLanguage('nodejs')}
                        className={`px-3 py-1 text-xs rounded transition-all font-semibold ${
                          codeLanguage === 'nodejs' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        Node.js (Cheerio)
                      </button>
                    </div>
                  </div>

                  <div className="border border-zinc-200 rounded-lg overflow-hidden flex flex-col">
                    <div className="bg-zinc-50 px-4 py-2 border-b border-zinc-200 flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-zinc-600">
                        {codeLanguage === 'python' ? 'ssc_bd_science_crawler.py' : 'ssc_bd_science_crawler.js'}
                      </span>
                      
                      <button
                        onClick={() => copyToClipboard(codeLanguage === 'python' ? PYTHON_SCRAPER_CODE : NODE_SCRAPER_CODE, 'scraper-code')}
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-800 font-medium px-2 py-1 rounded hover:bg-zinc-200"
                      >
                        {copiedText === 'scraper-code' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            Copied Script!
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Script
                          </>
                        )}
                      </button>
                    </div>

                    <div className="bg-zinc-950 p-4 font-mono text-[11px] text-zinc-300 overflow-x-auto leading-relaxed whitespace-pre">
                      {codeLanguage === 'python' ? PYTHON_SCRAPER_CODE : NODE_SCRAPER_CODE}
                    </div>
                  </div>

                  <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg">
                    <h4 className="text-xs font-bold text-zinc-800 uppercase tracking-wide font-mono mb-2">
                      Scraper Setup Checklist & Commands
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-zinc-600">
                      <div>
                        <p className="font-semibold text-zinc-800 mb-1">Python Setup:</p>
                        <code className="block bg-zinc-950 text-zinc-300 p-2 rounded text-[10px] font-mono select-all">
                          pip install requests beautifulsoup4
                        </code>
                        <p className="mt-1.5 leading-relaxed">
                          Utilizes native stream buffering for high-velocity scraping of massive textbooks and directories.
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold text-zinc-800 mb-1">Node.js Setup:</p>
                        <code className="block bg-zinc-950 text-zinc-300 p-2 rounded text-[10px] font-mono select-all">
                          npm install axios cheerio
                        </code>
                        <p className="mt-1.5 leading-relaxed">
                          Lightweight fast parser engine perfect for running server-side cron jobs tracking file updates.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-zinc-400 font-mono space-y-1.5">
          <p>© 2026 Bangladesh Secondary School Certificate (SSC) Scraping Engine Configurator</p>
          <p>National Curriculum and Textbook Board (NCTB) • Science Group Curriculum Architect</p>
        </div>
      </footer>

    </div>
  );
}
