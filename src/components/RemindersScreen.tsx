import React, { useState } from 'react';
import { Calendar, Clock, Check, X, AlertTriangle, Plus, PlusCircle, Activity, TrendingUp, Thermometer, ShieldCheck } from 'lucide-react';
import { MedicineReminder, Appointment, VitalsLog } from '../types';
import { INITIAL_REMINDERS, UPCOMING_APPOINTMENTS, VITALS_HISTORY } from '../data';

interface RemindersScreenProps {
  elderMode: boolean;
  onBookSuccess: (title: string, details: string) => void;
}

export default function RemindersScreen({ elderMode, onBookSuccess }: RemindersScreenProps) {
  const [reminders, setReminders] = useState<MedicineReminder[]>(INITIAL_REMINDERS);
  const [vitals, setVitals] = useState<VitalsLog[]>(VITALS_HISTORY);
  
  // Tab segments inside the screen
  const [activeTab, setActiveTab] = useState<'schedule' | 'vitals'>('schedule');

  // Reminders toggle
  const toggleReminderStatus = (id: string, status: 'Taken' | 'Skipped') => {
    setReminders(prev => prev.map(rem => {
      if (rem.id === id) {
        const isRepeatedMiss = status === 'Skipped' && rem.takenToday === 'Skipped';
        const consecutive = status === 'Skipped' ? rem.consecutiveMisses + 1 : 0;
        const alerted = consecutive >= 2;

        if (alerted && !rem.caregiverAlerted) {
          onBookSuccess(
            "⚠️ Missed Dose Alert Sent!",
            `Metformin 500mg was missed repeatedly. An automated SMS alert has been transmitted to caregiver (Arthur deyt, Spouse).`
          );
        }

        return {
          ...rem,
          takenToday: status,
          consecutiveMisses: consecutive,
          caregiverAlerted: alerted
        };
      }
      return rem;
    }));
  };

  // Add reminder state
  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('1 Tablet');
  const [newMedTime, setNewMedTime] = useState('08:00 AM');
  const [showAddMed, setShowAddMed] = useState(false);

  const handleAddMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName) return;
    const newRem: MedicineReminder = {
      id: `rem-${Date.now()}`,
      medicineName: newMedName,
      dosage: newMedDosage,
      frequency: "Daily",
      timeSlot: newMedTime,
      takenToday: 'Pending',
      consecutiveMisses: 0,
      caregiverAlerted: false
    };
    setReminders(prev => [...prev, newRem]);
    setNewMedName('');
    setShowAddMed(false);
    onBookSuccess("Medicine Schedule Created!", `${newMedName} schedule added successfully.`);
  };

  // Add vital state
  const [vitalBP_S, setVitalBP_S] = useState(120);
  const [vitalBP_D, setVitalBP_D] = useState(80);
  const [vitalBS, setVitalBS] = useState(110);
  const [vitalHR, setVitalHR] = useState(72);
  const [showAddVital, setShowAddVital] = useState(false);

  const handleAddVital = (e: React.FormEvent) => {
    e.preventDefault();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDay = days[new Date().getDay()] + ", Jul " + new Date().getDate();
    const newV: VitalsLog = {
      id: `vit-${Date.now()}`,
      timestamp: currentDay,
      bloodPressureSystolic: Number(vitalBP_S),
      bloodPressureDiastolic: Number(vitalBP_D),
      bloodSugar: Number(vitalBS),
      heartRate: Number(vitalHR),
      oxygenSpO2: 98,
      temperature: 98.4,
      weight: 76.0
    };
    setVitals(prev => [...prev, newV]);
    setShowAddVital(false);
    onBookSuccess("Vitals Logged Successfully!", `Your clinical stats have been recorded securely.`);
  };

  // Custom SVG Chart Calculation
  const maxSugar = Math.max(...vitals.map(v => v.bloodSugar)) + 20;
  const minSugar = Math.min(...vitals.map(v => v.bloodSugar)) - 20;
  const rangeSugar = maxSugar - minSugar;

  // Render SVG points
  const pointsSugar = vitals.map((v, i) => {
    const x = 30 + (i * 65);
    // invert Y since SVG 0,0 is top-left
    const y = 110 - ((v.bloodSugar - minSugar) / rangeSugar * 80);
    return { x, y, label: v.bloodSugar, labelX: v.timestamp };
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 overflow-y-auto">
      
      {/* Header bar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 sticky top-0 z-10 shadow-md">
        <h2 className="font-display font-bold text-lg tracking-wide">Reminders & Vitals</h2>
        
        {/* Nav segment */}
        <div className="flex bg-indigo-900/40 p-1 rounded-lg mt-3 border border-indigo-500/10">
          <button 
            onClick={() => setActiveTab('schedule')}
            className={`flex-1 text-center py-1 rounded text-xs font-semibold transition-all ${
              activeTab === 'schedule' ? 'bg-white text-blue-800 shadow-sm' : 'text-indigo-100 hover:text-white'
            }`}
          >
            Schedules
          </button>
          <button 
            onClick={() => setActiveTab('vitals')}
            className={`flex-1 text-center py-1 rounded text-xs font-semibold transition-all ${
              activeTab === 'vitals' ? 'bg-white text-blue-800 shadow-sm' : 'text-indigo-100 hover:text-white'
            }`}
          >
            Health Vitals
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4">
        
        {/* SCHEDULES & APPOINTMENT TRIGGER TAB */}
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            
            {/* Daily Compliance Rate */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Today's Compliance</span>
                <span className="font-display font-bold text-lg text-slate-800 mt-1">
                  {reminders.filter(r => r.takenToday === 'Taken').length} of {reminders.length} Doses Completed
                </span>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center text-xs font-bold text-emerald-600 font-mono">
                {Math.round((reminders.filter(r => r.takenToday === 'Taken').length / reminders.length) * 100)}%
              </div>
            </div>

            {/* Medicine Reminder Listing */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Medicines due today</h3>
                <button 
                  onClick={() => setShowAddMed(!showAddMed)}
                  className="text-xs font-bold text-blue-600 flex items-center space-x-1"
                >
                  <PlusCircle className="w-4.5 h-4.5" />
                  <span>Add Schedule</span>
                </button>
              </div>

              {/* Add Med Inline Form */}
              {showAddMed && (
                <form onSubmit={handleAddMed} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-md space-y-3">
                  <div>
                    <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Medicine Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Metformin 500mg, Lisinopril..."
                      value={newMedName}
                      onChange={(e) => setNewMedName(e.target.value)}
                      className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Dosage</label>
                      <input 
                        type="text" 
                        value={newMedDosage}
                        onChange={(e) => setNewMedDosage(e.target.value)}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Daily Time Trigger</label>
                      <select 
                        value={newMedTime}
                        onChange={(e) => setNewMedTime(e.target.value)}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      >
                        <option value="08:00 AM">08:00 AM (Morning)</option>
                        <option value="01:30 PM">01:30 PM (Noon)</option>
                        <option value="08:00 PM">08:00 PM (Night)</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-xs font-bold shadow">
                    Create reminder
                  </button>
                </form>
              )}

              {reminders.map(rem => (
                <div 
                  key={rem.id}
                  className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-start justify-between"
                >
                  <div className="space-y-1 pr-3">
                    <div className="flex items-center space-x-1.5 text-slate-400 font-mono text-[10px]">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{rem.timeSlot}</span>
                      <span className="text-slate-300">•</span>
                      <span>{rem.dosage}</span>
                    </div>
                    <h4 className="font-semibold text-sm text-slate-800">{rem.medicineName}</h4>
                    {rem.notes && <p className="text-[11px] text-slate-400 italic">"{rem.notes}"</p>}
                    
                    {rem.consecutiveMisses >= 2 && (
                      <div className="flex items-center space-x-1 text-[10px] font-bold text-red-500 mt-1.5 bg-red-50 px-2 py-0.5 rounded border border-red-100">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Repeated Doses Missed! Caregiver Notified</span>
                      </div>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex space-x-1">
                    <button
                      onClick={() => toggleReminderStatus(rem.id, 'Taken')}
                      className={`p-2 rounded-xl border transition-colors ${
                        rem.takenToday === 'Taken' 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-emerald-50 hover:text-emerald-500'
                      }`}
                      title="Mark Taken"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleReminderStatus(rem.id, 'Skipped')}
                      className={`p-2 rounded-xl border transition-colors ${
                        rem.takenToday === 'Skipped' 
                          ? 'bg-red-500 border-red-500 text-white' 
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-red-50 hover:text-red-500'
                      }`}
                      title="Mark Skipped"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Upcoming Appointments Tracker */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Scheduled Clinic Visits</h3>
              {UPCOMING_APPOINTMENTS.map(appt => (
                <div 
                  key={appt.id}
                  className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase">
                      {appt.type}
                    </span>
                    <div className="flex items-center space-x-1 text-slate-400 font-mono text-[10px]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{appt.date}</span>
                      <span className="text-slate-300">•</span>
                      <span>{appt.time}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">{appt.doctorName}</h4>
                    <p className="text-xs text-slate-500">{appt.specialty} • {appt.hospitalName}</p>
                  </div>

                  {/* Dynamic Alert timing buttons */}
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span>Alarm Triggers:</span>
                    <div className="flex space-x-1.5 font-bold font-mono">
                      <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-400">1 Day Before</span>
                      <span className="bg-blue-50 px-2 py-0.5 rounded border border-blue-100 text-blue-600">1 Hour Before</span>
                      <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-400">Now</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* VITALS LOGGER & CUSTOM SVG CHARTS TAB */}
        {activeTab === 'vitals' && (
          <div className="space-y-4">
            
            {/* Vitals Summary Strip */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white p-2.5 rounded-2xl border border-slate-100 text-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Systolic BP</span>
                <span className="font-display font-black text-sm text-slate-700">{vitals[vitals.length - 1].bloodPressureSystolic} mmHg</span>
              </div>
              <div className="bg-white p-2.5 rounded-2xl border border-slate-100 text-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Blood Glucose</span>
                <span className="font-display font-black text-sm text-slate-700">{vitals[vitals.length - 1].bloodSugar} mg/dL</span>
              </div>
              <div className="bg-white p-2.5 rounded-2xl border border-slate-100 text-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Heart Rate</span>
                <span className="font-display font-black text-sm text-slate-700">{vitals[vitals.length - 1].heartRate} BPM</span>
              </div>
            </div>

            {/* Custom Interactive SVG Chart */}
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-800">Fasting Glucose Levels Trend</h4>
                  <p className="text-[10px] text-slate-400">Log progression over active week</p>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">Fasting Goal: &lt; 120</span>
              </div>

              {/* Chart Grid Panel */}
              <div className="relative bg-slate-50 border border-slate-100 rounded-2xl p-2 flex items-center justify-center">
                <svg viewBox="0 0 320 140" className="w-full h-auto">
                  {/* Grid Lines */}
                  <line x1="30" y1="30" x2="310" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="30" y1="70" x2="310" y2="70" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="3,3" />
                  <line x1="30" y1="110" x2="310" y2="110" stroke="#f1f5f9" strokeWidth="1" />

                  {/* Y Axis Reference */}
                  <text x="5" y="34" className="text-[8px] font-mono fill-slate-400 font-bold">{maxSugar}</text>
                  <text x="5" y="74" className="text-[8px] font-mono fill-emerald-500 font-black">120</text>
                  <text x="5" y="114" className="text-[8px] font-mono fill-slate-400 font-bold">{minSugar}</text>

                  {/* Plotting Line */}
                  <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={pointsSugar.map(p => `${p.x},${p.y}`).join(' ')}
                  />

                  {/* Interactive Nodes and Value tags */}
                  {pointsSugar.map((p, idx) => (
                    <g key={idx}>
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="4.5"
                        fill="#3b82f6"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                      />
                      <text
                        x={p.x}
                        y={p.y - 10}
                        textAnchor="middle"
                        className="text-[9px] font-mono fill-slate-700 font-black"
                      >
                        {p.label}
                      </text>
                      <text
                        x={p.x}
                        y="130"
                        textAnchor="middle"
                        className="text-[8px] font-semibold fill-slate-400"
                      >
                        {p.labelX.split(',')[0]}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* SIBLING: Log clinical stat controls */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Daily Physiological Logs</h3>
                <button 
                  onClick={() => setShowAddVital(!showAddVital)}
                  className="text-xs font-bold text-blue-600 flex items-center space-x-1"
                >
                  <PlusCircle className="w-4.5 h-4.5" />
                  <span>Log Vitals</span>
                </button>
              </div>

              {showAddVital && (
                <form onSubmit={handleAddVital} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-md space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">BP (Systolic)</label>
                      <input 
                        type="number" 
                        value={vitalBP_S}
                        onChange={(e) => setVitalBP_S(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">BP (Diastolic)</label>
                      <input 
                        type="number" 
                        value={vitalBP_D}
                        onChange={(e) => setVitalBP_D(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Fasting Blood Sugar</label>
                      <input 
                        type="number" 
                        value={vitalBS}
                        onChange={(e) => setVitalBS(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Heart Rate (BPM)</label>
                      <input 
                        type="number" 
                        value={vitalHR}
                        onChange={(e) => setVitalHR(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-xs font-bold shadow">
                    Save Stats
                  </button>
                </form>
              )}

              {/* Logs List */}
              <div className="space-y-2.5">
                {vitals.slice().reverse().map(log => (
                  <div key={log.id} className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-600">{log.timestamp}</span>
                    <div className="flex space-x-3 text-slate-500 font-mono">
                      <span>BP: <strong className="text-slate-700">{log.bloodPressureSystolic}/{log.bloodPressureDiastolic}</strong></span>
                      <span>Glucose: <strong className="text-slate-700">{log.bloodSugar}</strong></span>
                      <span>HR: <strong className="text-slate-700">{log.heartRate}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
