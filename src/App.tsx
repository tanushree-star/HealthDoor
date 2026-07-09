import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Home, 
  Stethoscope, 
  Shield, 
  Clock, 
  Bot, 
  MapPin, 
  User, 
  ChevronRight, 
  PhoneCall, 
  Heart, 
  FileText, 
  Info, 
  BellRing, 
  Battery, 
  Wifi, 
  Volume2,
  X
} from 'lucide-react';

import { FamilyProfile } from './types';
import { INITIAL_PROFILES } from './data';

// Custom screen imports
import DoctorNurseScreen from './components/DoctorNurseScreen';
import SOSScreens from './components/SOSScreens';
import MedicalVaultScreen from './components/MedicalVaultScreen';
import RemindersScreen from './components/RemindersScreen';
import AIScreen from './components/AIScreen';
import TrackingScreen from './components/TrackingScreen';
import ProfileScreen from './components/ProfileScreen';
import DevHandoverGuide from './components/DevHandoverGuide';

export default function App() {
  const [profiles, setProfiles] = useState<FamilyProfile[]>(INITIAL_PROFILES);
  const [activeProfileId, setActiveProfileId] = useState<string>('prof-1');
  
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'home' | 'consult' | 'vault' | 'reminders' | 'ai' | 'tracking' | 'profile'>('home');
  
  // Emergency SOS modal active state
  const [sosActive, setSosActive] = useState(false);
  
  // Accessibility "Elderly Mode" state
  const [elderMode, setElderMode] = useState(false);

  // Architectural Handbook Modal state
  const [showHandbook, setShowHandbook] = useState(false);

  // App-wide custom toast alerts
  const [toast, setToast] = useState<{ title: string; details: string } | null>(null);

  const activeProfile = profiles.find(p => p.id === activeProfileId) || profiles[0];

  const triggerToast = (title: string, details: string) => {
    setToast({ title, details });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  const handleTriggerSOS = () => {
    setSosActive(true);
    triggerToast("🚨 Emergency SOS Initialized!", "Ambulance selection panel loaded, broadcasting GPS data.");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 md:p-6 select-none custom-scrollbar font-sans antialiased text-slate-100">
      
      {/* Dynamic Toast Alert Banner */}
      {toast && (
        <div className="fixed top-4 z-50 max-w-sm w-full bg-slate-950 border-l-4 border-emerald-500 rounded-2xl shadow-2xl p-4 flex items-start space-x-3 text-xs animate-slide-in">
          <div className="bg-emerald-500/15 p-2 rounded-xl text-emerald-400">
            <BellRing className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-slate-100 uppercase tracking-wide">{toast.title}</h4>
            <p className="text-slate-400 mt-1 leading-relaxed">{toast.details}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-slate-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Container Layout */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Visual Brand & Live Mobile Frame Simulator (1/2 size) */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-4">
          
          {/* Brand Intro & Tagline */}
          <div className="text-center space-y-1 w-full max-w-md">
            <div className="inline-flex items-center space-x-1.5 bg-blue-600/15 text-blue-400 px-3 py-1 rounded-full border border-blue-500/10 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
              <span>HealthDoor Live Simulator</span>
            </div>
            <h1 className="text-3xl font-display font-black text-white tracking-tight mt-1.5">HealthDoor</h1>
            <p className="text-sm text-slate-400 font-medium italic">
              “Healthcare at Your Door, When Every Minute Matters.”
            </p>
          </div>

          {/* Interactive Mobile Device Frame */}
          <div className="relative bg-slate-950 p-4 rounded-[40px] shadow-2xl border-4 border-slate-800 w-full max-w-[390px] h-[780px] flex flex-col overflow-hidden">
            
            {/* Front Camera notch */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-950 rounded-full z-30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-900 border border-slate-800"></div>
            </div>

            {/* Mobile Native Status Bar */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono font-bold px-4 pt-1.5 pb-2.5 bg-slate-50 border-b border-slate-100/50 z-20 flex-shrink-0">
              <span>9:41 AM</span>
              <div className="flex items-center space-x-1.5">
                <span className="text-[9px] bg-blue-100 text-blue-700 px-1 rounded uppercase font-sans font-black">5G LTE</span>
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Simulated Screen Body */}
            <div className="flex-1 overflow-hidden relative bg-slate-50 flex flex-col">
              
              {/* IF EMERGENCY SOS IS ACTIVE (Interferes over all screens) */}
              {sosActive ? (
                <SOSScreens 
                  onCancel={() => setSosActive(false)} 
                  activeProfile={activeProfile} 
                />
              ) : (
                
                // STANDARD APP CONTAINER
                <div className="flex flex-col h-full">
                  
                  {/* Active screen mapping */}
                  <div className="flex-1 overflow-hidden relative">
                    {activeTab === 'home' && (
                      <div className="h-full overflow-y-auto p-4 space-y-4 bg-slate-50 text-slate-900">
                        
                        {/* Dynamic greeting header */}
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Welcome Back</span>
                            <h3 className="font-display font-black text-lg text-slate-800">Hello, {activeProfile.name}!</h3>
                          </div>
                          
                          {/* Quick SOS Trigger Shortcut */}
                          <button 
                            onClick={handleTriggerSOS}
                            className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-full animate-emergency-pulse shadow-md flex items-center justify-center border-2 border-white/20"
                          >
                            <ShieldAlert className="w-5.5 h-5.5 text-white" />
                          </button>
                        </div>

                        {/* Switch Active Family Member Slider */}
                        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Patient Ledger</span>
                            <button onClick={() => setActiveTab('profile')} className="text-[11px] font-bold text-blue-600 hover:underline">
                              Manage ({profiles.length})
                            </button>
                          </div>
                          <div className="flex space-x-2 overflow-x-auto pb-0.5 custom-scrollbar">
                            {profiles.map(p => (
                              <button
                                key={p.id}
                                onClick={() => {
                                  setActiveProfileId(p.id);
                                  triggerToast("Patient Profile Swapped", `Now viewing clinical logs for ${p.name}.`);
                                }}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                                  p.id === activeProfileId 
                                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {p.name} ({p.relation})
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* BIG RED RADAR EMERGENCY SOS TRIGGER */}
                        <div className="bg-red-50 border border-red-100/80 rounded-3xl p-4 text-center space-y-3 shadow-sm relative overflow-hidden">
                          {/* Radial glowing waves */}
                          <div className="radar-signal bg-red-600/5 w-24 h-24 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                          
                          <div className="space-y-1 relative z-10">
                            <h3 className="font-display font-black text-red-700 text-base uppercase tracking-wide">Emergency SOS</h3>
                            <p className="text-[11px] text-red-500/90 leading-normal max-w-xs mx-auto">
                              Experiencing cardiac symptoms, breathing distress, or sudden injury? Trigger immediate dispatch now.
                            </p>
                          </div>

                          <button
                            onClick={handleTriggerSOS}
                            className={`relative z-10 mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-red-600 to-rose-500 hover:from-red-700 hover:to-rose-600 flex items-center justify-center text-white shadow-lg animate-emergency-pulse border-4 border-white ${
                              elderMode ? 'w-20 h-20' : ''
                            }`}
                          >
                            <ShieldAlert className="w-8 h-8" />
                          </button>
                          
                          <div className="text-[9px] font-mono font-bold text-red-500 tracking-wider">
                            GPS TRACKING ACTIVE • 24/7 DISPATCHER ON CALL
                          </div>
                        </div>

                        {/* Quick Action Shortcuts Grid */}
                        <div className="space-y-2.5">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">HealthDoor Quick Services</span>
                          <div className="grid grid-cols-2 gap-2">
                            
                            <button 
                              onClick={() => setActiveTab('consult')}
                              className="bg-white hover:bg-slate-50 p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start space-y-1.5 text-left transition-colors"
                            >
                              <div className="bg-blue-50 p-1.5 rounded-lg text-blue-600">
                                <Stethoscope className="w-5 h-5" />
                              </div>
                              <span className="font-bold text-xs text-slate-800">Book Doctor / Nurse</span>
                              <span className="text-[10px] text-slate-400">Audio, Video or Home Visit</span>
                            </button>

                            <button 
                              onClick={() => {
                                setActiveTab('vault');
                                triggerToast("Digital Vault Opened", "Add records, scan diagnostics or retrieve opinions.");
                              }}
                              className="bg-white hover:bg-slate-50 p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start space-y-1.5 text-left transition-colors"
                            >
                              <div className="bg-teal-50 p-1.5 rounded-lg text-teal-600">
                                <Shield className="w-5 h-5" />
                              </div>
                              <span className="font-bold text-xs text-slate-800">Secure Medical Vault</span>
                              <span className="text-[10px] text-slate-400">Prescriptions & Scans</span>
                            </button>

                            <button 
                              onClick={() => setActiveTab('reminders')}
                              className="bg-white hover:bg-slate-50 p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start space-y-1.5 text-left transition-colors"
                            >
                              <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-600">
                                <Clock className="w-5 h-5" />
                              </div>
                              <span className="font-bold text-xs text-slate-800">Smart Reminders</span>
                              <span className="text-[10px] text-slate-400">Check doses & log vitals</span>
                            </button>

                            <button 
                              onClick={() => setActiveTab('ai')}
                              className="bg-white hover:bg-slate-50 p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start space-y-1.5 text-left transition-colors"
                            >
                              <div className="bg-emerald-50 p-1.5 rounded-lg text-emerald-600">
                                <Bot className="w-5 h-5" />
                              </div>
                              <span className="font-bold text-xs text-slate-800">AI Symptoms Check</span>
                              <span className="text-[10px] text-slate-400">Powered by Gemini 3.5</span>
                            </button>

                          </div>
                        </div>

                        {/* Immediate upcoming schedule notification ticker */}
                        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-start justify-between">
                          <div className="flex items-center space-x-3 pr-2">
                            <div className="bg-amber-50 p-2.5 rounded-xl text-amber-500 animate-pulse">
                              <Clock className="w-5.5 h-5.5" />
                            </div>
                            <div>
                              <span className="text-[9px] uppercase font-bold text-slate-400 font-mono">Next Medication Due</span>
                              <h4 className="font-bold text-xs text-slate-800 mt-0.5">Metformin 500mg</h4>
                              <p className="text-[10px] text-slate-400">1 Tablet • Morning • 08:00 AM</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => setActiveTab('reminders')}
                            className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1.5 rounded-xl self-center"
                          >
                            View All
                          </button>
                        </div>

                        {/* Smartwatch Telemetry Indicator (Mock representation for high quality) */}
                        <div className="bg-slate-900 text-white p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                          <div className="flex items-center space-x-2.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                            <span className="text-[11px] font-bold text-slate-200">Wearable Health Sensor Link</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">CONNECTED • 72 BPM</span>
                        </div>

                      </div>
                    )}

                    {activeTab === 'consult' && (
                      <DoctorNurseScreen 
                        onBack={() => setActiveTab('home')} 
                        onBookSuccess={triggerToast}
                        elderMode={elderMode}
                      />
                    )}

                    {activeTab === 'vault' && (
                      <MedicalVaultScreen 
                        elderMode={elderMode}
                        onBookSuccess={triggerToast}
                      />
                    )}

                    {activeTab === 'reminders' && (
                      <RemindersScreen 
                        elderMode={elderMode}
                        onBookSuccess={triggerToast}
                      />
                    )}

                    {activeTab === 'ai' && (
                      <AIScreen 
                        onTriggerSOS={handleTriggerSOS}
                        elderMode={elderMode}
                      />
                    )}

                    {activeTab === 'tracking' && (
                      <TrackingScreen 
                        onBackToHome={() => setActiveTab('home')}
                        onBookSuccess={triggerToast}
                      />
                    )}

                    {activeTab === 'profile' && (
                      <ProfileScreen 
                        profiles={profiles}
                        activeProfile={activeProfile}
                        onChangeProfile={setActiveProfileId}
                        onAddProfile={(newP) => setProfiles(prev => [...prev, newP])}
                        elderMode={elderMode}
                        setElderMode={setElderMode}
                        onBookSuccess={triggerToast}
                      />
                    )}
                  </div>

                  {/* BOTTOM SEVEN-TAB NAVIGATION BAR */}
                  <div className="bg-white border-t border-slate-200 py-1.5 px-1 flex justify-around items-center z-10 flex-shrink-0">
                    
                    <button 
                      onClick={() => setActiveTab('home')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Home className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Home</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('consult')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'consult' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Stethoscope className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Consult</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('vault')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'vault' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Shield className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Vault</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('reminders')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'reminders' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Clock className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Alerts</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('ai')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'ai' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Bot className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Assistant</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('tracking')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'tracking' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <MapPin className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Tracking</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('profile')} 
                      className={`flex flex-col items-center flex-1 transition-colors ${activeTab === 'profile' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <User className="w-5 h-5" />
                      <span className="text-[9px] font-bold mt-0.5">Profile</span>
                    </button>

                  </div>

                </div>
              )}

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Educational Developer Blueprints Drawer */}
        <div className="lg:col-span-5 bg-slate-950 p-5 rounded-[32px] border border-slate-800 shadow-xl space-y-4 text-xs">
          <div className="flex items-center space-x-2">
            <Info className="w-5 h-5 text-indigo-400" />
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-slate-200">
              HealthDoor Handover &amp; Database Handbook
            </h2>
          </div>
          
          <p className="text-slate-400 leading-relaxed font-medium">
            This workspace includes full structural setups to migrate this client-side Vite design into **React Native, Expo, and durable Firebase**. 
            Press the button below to view security schemas, Firestore rulesets, and deployment guides.
          </p>

          <button 
            onClick={() => setShowHandbook(!showHandbook)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5"
          >
            <span>{showHandbook ? "Collapse Developer Handover" : "Inspect Developer Blueprints & Rules"}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${showHandbook ? 'rotate-90' : ''}`} />
          </button>

          {showHandbook && (
            <div className="border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-900 max-h-[500px] overflow-y-auto custom-scrollbar">
              <DevHandoverGuide />
            </div>
          )}

          {/* Quick specs section */}
          <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 space-y-3 font-mono text-[10px] text-slate-400">
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block font-sans">
              System Specifications &amp; Architectural Security
            </span>
            <div className="space-y-1">
              <p>📍 <strong className="text-slate-200">Geolocation Permission</strong>: Enabled for ambulance dispatch tracking &amp; receiving clinic ETA.</p>
              <p>🔑 <strong className="text-slate-200">Gemini Key Storage</strong>: Managed entirely on secure Node container, proxying via `/api/gemini/analyze` to bypass browser exposure.</p>
              <p>📋 <strong className="text-slate-200">Durable Security Rule Pattern</strong>: Attribute-Based Access Control (ABAC) with custom tokens.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
