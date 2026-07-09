import React, { useState } from 'react';
import { Shield, Folder, Calendar, MapPin, Eye, Share2, Clipboard, Plus, Upload, Check, ChevronRight, UserCheck, Trash2 } from 'lucide-react';
import { MedicalRecord, Doctor } from '../types';
import { INITIAL_RECORDS, INITIAL_DOCTORS } from '../data';

interface MedicalVaultProps {
  elderMode: boolean;
  onBookSuccess: (title: string, details: string) => void;
}

export default function MedicalVaultScreen({ elderMode, onBookSuccess }: MedicalVaultProps) {
  const [records, setRecords] = useState<MedicalRecord[]>(INITIAL_RECORDS);
  const [sortBy, setSortBy] = useState<'Date' | 'Hospital' | 'Type'>('Date');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  
  // Multiple Opinions state
  const [comparingOpinions, setComparingOpinions] = useState<boolean>(false);
  const [preferredOpinions, setPreferredOpinions] = useState<Record<string, string>>({
    'rec-1': 'Dr. Aisha Patel (Endocrinologist)' // default selection
  });

  // Upload simulation
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleFileSim = () => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev !== null && prev >= 100) {
          clearInterval(interval);
          
          // Add newly uploaded mock record
          const newRec: MedicalRecord = {
            id: `rec-${Date.now()}`,
            title: "Simulated Lab Report (Fast-Upload)",
            type: "Blood Report",
            date: "2026-07-09",
            hospital: "City Health General Hospital",
            doctorName: "Dr. Robert Chen",
            fileSize: "1.2 MB",
            summary: "Uploaded and categorized. Fasting glucose at 112 mg/dL. Normal values overall. Recommend consulting a clinical general physician.",
            allergies: [],
            chronicDiseases: [],
            sharedWith: [],
          };
          setRecords(prevRecs => [newRec, ...prevRecs]);
          setTimeout(() => setUploadProgress(null), 1000);
          onBookSuccess("Vault Record Saved!", "Your document has been auto-scanned, encrypted, and filed into the Medical Vault.");
          return 100;
        }
        return (prev || 0) + 30;
      });
    }, 300);
  };

  const deleteRecord = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRecords(records.filter(r => r.id !== id));
    if (selectedRecord?.id === id) {
      setSelectedRecord(null);
    }
  };

  const handleSelectOpinion = (recordId: string, doctorName: string) => {
    setPreferredOpinions(prev => ({
      ...prev,
      [recordId]: doctorName
    }));
    onBookSuccess("Preferred Plan Saved!", `You have selected ${doctorName}'s treatment guidelines for this record.`);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 overflow-y-auto">
      
      {/* Vault Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white p-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center space-x-2.5">
          <Shield className="w-5.5 h-5.5 text-emerald-300" />
          <h2 className="font-display font-bold text-lg tracking-wide">E2E Medical Vault</h2>
        </div>
        <p className="text-[11px] text-teal-100 mt-1 leading-relaxed">
          Secure, blockchain-verified medical record storage. Share once, reuse everywhere.
        </p>

        {/* Sorting segments */}
        <div className="flex bg-teal-900/40 p-1 rounded-lg mt-3.5 border border-teal-500/10">
          {(['Date', 'Hospital', 'Type'] as const).map(option => (
            <button
              key={option}
              onClick={() => setSortBy(option)}
              className={`flex-1 text-center py-1 rounded text-[11px] font-semibold transition-all ${
                sortBy === option ? 'bg-white text-teal-900 shadow-sm' : 'text-teal-100 hover:text-white'
              }`}
            >
              Group By {option}
            </button>
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 p-4 space-y-4">
        
        {/* DETAIL VIEW CARD */}
        {selectedRecord ? (
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
            
            {/* Header / Title */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[9px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full uppercase">
                  {selectedRecord.type}
                </span>
                <h3 className="font-bold text-base text-slate-800 mt-1.5 leading-tight">{selectedRecord.title}</h3>
                <div className="flex items-center space-x-3 text-slate-400 text-xs mt-1.5 font-mono">
                  <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1 text-teal-600" /> {selectedRecord.date}</span>
                  <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1 text-teal-600" /> {selectedRecord.hospital}</span>
                </div>
              </div>
              <button 
                onClick={() => { setSelectedRecord(null); setComparingOpinions(false); }}
                className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-xl"
              >
                Back List
              </button>
            </div>

            {/* Smart Summarizer */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1.5">
              <span className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">AI Clinical Insight Summary</span>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {selectedRecord.summary}
              </p>
            </div>

            {/* SIBLING BLOCK: Multiple Doctor Opinions and Side-By-Side Comparisons */}
            {selectedRecord.diagnosesOpinions && selectedRecord.diagnosesOpinions.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Compare Doctor Opinions</span>
                  <button 
                    onClick={() => setComparingOpinions(!comparingOpinions)}
                    className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100"
                  >
                    {comparingOpinions ? "Collapse Table" : "Compare Side-by-Side"}
                  </button>
                </div>

                {comparingOpinions ? (
                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 text-xs">
                    <div className="grid grid-cols-2 bg-slate-100 border-b border-slate-200 font-bold p-2 text-slate-700">
                      <div>Opinion A</div>
                      <div>Opinion B</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 p-3">
                      {selectedRecord.diagnosesOpinions.map((op, i) => (
                        <div key={i} className="space-y-2">
                          <p className="font-semibold text-slate-800">{op.doctorName}</p>
                          <div className="bg-white p-2 rounded-lg border border-slate-100">
                            <span className="text-[9px] text-slate-400 uppercase font-mono">Diagnosis</span>
                            <p className="text-slate-600 mt-0.5 leading-relaxed">{op.diagnosis}</p>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-100">
                            <span className="text-[9px] text-slate-400 uppercase font-mono">Treatment Recommendation</span>
                            <p className="text-slate-600 mt-0.5 whitespace-pre-line leading-relaxed font-mono text-[10px]">{op.treatment}</p>
                          </div>
                          
                          <button
                            type="button"
                            onClick={() => handleSelectOpinion(selectedRecord.id, op.doctorName)}
                            className={`w-full py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                              preferredOpinions[selectedRecord.id] === op.doctorName 
                                ? 'bg-emerald-600 text-white border-emerald-600' 
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {preferredOpinions[selectedRecord.id] === op.doctorName ? "✓ SELECTED PLAN" : "CHOOSE PLAN"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedRecord.diagnosesOpinions.map((op, i) => (
                      <div key={i} className="bg-white border border-slate-200 rounded-2xl p-3 space-y-2 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800">{op.doctorName}</span>
                          <span className="text-[9px] font-mono text-slate-400">{op.date}</span>
                        </div>
                        <div className="grid grid-cols-1 gap-2 text-xs text-slate-600">
                          <p><strong className="text-slate-700">Diagnosis:</strong> {op.diagnosis}</p>
                          <p className="whitespace-pre-line leading-relaxed"><strong className="text-slate-700">Treatment:</strong><br/>{op.treatment}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectOpinion(selectedRecord.id, op.doctorName)}
                          className={`w-full py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                            preferredOpinions[selectedRecord.id] === op.doctorName 
                              ? 'bg-emerald-600 text-white border-emerald-600' 
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {preferredOpinions[selectedRecord.id] === op.doctorName ? "✓ Active Preferred Treatment Plan" : "Choose this Treatment Plan"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Document sharing and access panel */}
            <div className="border-t border-slate-100 pt-3 space-y-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Access Permissions</span>
              <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-600 font-medium">Shared with certified specialists</span>
                <span className="text-xs font-mono font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">
                  {selectedRecord.sharedWith.length} Doctors
                </span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
                *Records are end-to-end encrypted with key-wrapping. You can revoke access at any time from your settings panel.
              </p>
            </div>
          </div>
        ) : (
          
          // RECORDS LIST VIEW
          <div className="space-y-4">
            
            {/* Upload Prescription Card */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onClick={handleFileSim}
              className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all ${
                dragActive 
                  ? 'border-emerald-500 bg-emerald-50' 
                  : 'border-slate-200 bg-white hover:border-teal-300'
              }`}
            >
              {uploadProgress !== null ? (
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto text-teal-600 animate-spin">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-slate-600 font-bold font-mono">Scanning and encrypting... {uploadProgress}%</p>
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden mx-auto">
                    <div className="h-full bg-teal-600 transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mx-auto text-teal-600">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-slate-700 font-bold">Upload prescription, lab test, or scan</p>
                  <p className="text-[10px] text-slate-400">Drag-and-drop file here or click to browse</p>
                  <span className="inline-block text-[9px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded mt-2">
                    Auto-categorize Active
                  </span>
                </div>
              )}
            </div>

            {/* List records grouped by filter */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Your Categorized Medical Vault</h3>
              {records.map(rec => (
                <div 
                  key={rec.id}
                  onClick={() => setSelectedRecord(rec)}
                  className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-300 transition-colors cursor-pointer flex items-start space-x-3.5"
                >
                  <div className="bg-teal-50 p-2.5 rounded-xl text-teal-600 flex-shrink-0">
                    <Folder className="w-5.5 h-5.5" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[9px] font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded uppercase">
                        {rec.type}
                      </span>
                      <span className="text-[10px] text-slate-400 ml-auto font-mono">{rec.date}</span>
                    </div>
                    <h4 className="font-semibold text-sm text-slate-800 leading-snug truncate">{rec.title}</h4>
                    
                    <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                      <span className="truncate">{rec.hospital}</span>
                      <span className="flex-shrink-0 font-mono text-[10px]">{rec.fileSize}</span>
                    </div>

                    {rec.diagnosesOpinions && rec.diagnosesOpinions.length > 0 && (
                      <span className="inline-block text-[9px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded uppercase mt-1">
                        Compare {rec.diagnosesOpinions.length} Opinions
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 self-center">
                    <button 
                      onClick={(e) => deleteRecord(rec.id, e)}
                      className="p-1 rounded text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <ChevronRight className="w-5 h-5 text-slate-300" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
