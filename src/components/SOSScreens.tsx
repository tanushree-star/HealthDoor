import React, { useState, useEffect } from 'react';
import { ShieldAlert, MapPin, Truck, Phone, Star, AlertCircle, Users, Activity, Heart, X, Check, ArrowRight } from 'lucide-react';
import { FamilyProfile } from '../types';

interface SOSScreensProps {
  onCancel: () => void;
  activeProfile: FamilyProfile;
}

export default function SOSScreens({ onCancel, activeProfile }: SOSScreensProps) {
  const [sosStep, setSosStep] = useState<'selecting' | 'dispatching'>('selecting');
  const [emergencyType, setEmergencyType] = useState<string>('General Medical Emergency');
  const [countdown, setCountdown] = useState(10);
  const [gpsLocked, setGpsLocked] = useState(false);
  const [dispatchProgress, setDispatchProgress] = useState(0);
  const [caregiverNotified, setCaregiverNotified] = useState(false);
  const [profileConsent, setProfileConsent] = useState(true);

  // GPS Sim
  useEffect(() => {
    const timer = setTimeout(() => {
      setGpsLocked(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Automatic transition if user waits 5 seconds on select
  useEffect(() => {
    if (sosStep === 'selecting') {
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setSosStep('dispatching');
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [sosStep]);

  // Dispatch progress map animation
  useEffect(() => {
    if (sosStep === 'dispatching') {
      const interval = setInterval(() => {
        setDispatchProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [sosStep]);

  const triggerInstantDispatch = (type: string) => {
    setEmergencyType(type);
    setSosStep('dispatching');
  };

  // Hospital Recommendation Engine
  const getRecommendedHospital = (type: string) => {
    if (type.includes('Chest') || type.includes('Cardiac') || type.includes('Heart')) {
      return {
        name: 'Metro Cardiac Specialty Center',
        distance: '1.2 miles',
        eta: '4 mins',
        reason: 'Level-1 Cardiac ICU, on-call interventional cardiologist team'
      };
    }
    if (type.includes('Diabetes') || type.includes('Sugar') || type.includes('Insulin')) {
      return {
        name: 'St. Jude Diabetes Care Clinic',
        distance: '1.5 miles',
        eta: '5 mins',
        reason: 'Emergency metabolic stabilization & endocrinology ward'
      };
    }
    return {
      name: 'City Health General Hospital',
      distance: '2.3 miles',
      eta: '8 mins',
      reason: 'General emergency trauma center & pediatric ICU support'
    };
  };

  const hospital = getRecommendedHospital(emergencyType);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-white overflow-y-auto">
      
      {/* STEP 1: SELECTING EMERGENCY STATE & AUTO-COUNTDOWN */}
      {sosStep === 'selecting' && (
        <div className="p-4 flex-1 flex flex-col justify-between text-center relative">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-red-500 uppercase tracking-widest bg-red-950/40 px-2 py-0.5 rounded border border-red-500/20">
              HealthDoor SOS Launcher
            </span>
            <button onClick={onCancel} className="p-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Radar effect in center */}
          <div className="my-6 relative flex items-center justify-center">
            <div className="radar-signal bg-red-600/10 w-44 h-44 absolute"></div>
            <div className="radar-signal bg-red-600/20 w-32 h-32 absolute" style={{ animationDelay: '0.8s' }}></div>
            <button 
              onClick={() => setSosStep('dispatching')}
              className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-red-600 to-rose-500 animate-emergency-pulse shadow-2xl flex flex-col items-center justify-center border-4 border-white/20 hover:scale-105 active:scale-95 transition-transform"
            >
              <ShieldAlert className="w-10 h-10 text-white" />
              <span className="font-display font-bold text-xs uppercase tracking-wide mt-1">TAP NOW</span>
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="font-display font-black text-2xl tracking-tight text-white uppercase">Confirm Emergency</h2>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              Auto-dispatching the nearest advanced cardiac ambulance in <span className="text-red-500 font-bold font-mono text-sm">{countdown}s</span>... Tap a specialty option below to customize dispatch priority instantly.
            </p>
          </div>

          {/* Quick Selections */}
          <div className="grid grid-cols-2 gap-2 my-5 text-left">
            {[
              { label: 'Chest Pain / Cardiac', icon: '❤️' },
              { label: 'Diabetes Shock / Sugar', icon: '🩸' },
              { label: 'Severe Injury / Fall', icon: '⚠️' },
              { label: 'Elder Breathing Crisis', icon: '🫁' }
            ].map(item => (
              <button
                key={item.label}
                onClick={() => triggerInstantDispatch(item.label)}
                className="bg-slate-900 border border-slate-800 hover:border-red-500/50 p-2.5 rounded-xl flex items-center space-x-2 transition-all active:bg-slate-800"
              >
                <span className="text-base">{item.icon}</span>
                <span className="text-xs font-semibold text-slate-300 leading-tight">{item.label}</span>
              </button>
            ))}
          </div>

          {/* GPS Location Tracker Bottom */}
          <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800 flex items-center space-x-3 text-left">
            <div className={`p-2 rounded-lg ${gpsLocked ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400 animate-pulse'}`}>
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Current Location Tracker</span>
              <p className="text-xs text-slate-200 font-medium truncate">
                {gpsLocked ? 'GPS LOCKED: Suite 201, 742 Evergreen Terrace (Accuracy 3m)' : 'Acquiring high-accuracy satellite GPS coordinates...'}
              </p>
            </div>
          </div>
        </div>
      )}


      {/* STEP 2: EMERGENCY ACTIVATED & ACTIVE LIVE TRAFFIC DISPATCH */}
      {sosStep === 'dispatching' && (
        <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
          
          {/* Top critical Status card */}
          <div className="bg-gradient-to-r from-red-600 to-rose-700 p-3.5 rounded-2xl shadow-xl space-y-1.5 relative overflow-hidden">
            <div className="absolute right-2 top-2 bg-white/20 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded uppercase animate-pulse">
              Urgent Dispatch
            </div>
            <div className="flex items-center space-x-2">
              <Truck className="w-5 h-5 text-white animate-bounce" />
              <h3 className="font-display font-black text-sm uppercase tracking-wide">Ambulance dispatched</h3>
            </div>
            <p className="text-xs text-white/95 leading-relaxed">
              Advanced Life Support Ambulance **HD-EM-292** is on route. ETA: <span className="font-mono font-bold text-sm bg-white text-red-700 px-1.5 py-0.5 rounded ml-1">5-7 MINS</span>
            </p>
            <div className="flex items-center space-x-1.5 pt-1.5 text-[10px] text-white/80">
              <MapPin className="w-3.5 h-3.5" />
              <span>Recommended Route: {hospital.name} ({hospital.distance})</span>
            </div>
          </div>

          {/* Simulated Active Route Map (100% customized SVG) */}
          <div className="relative h-40 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
            
            {/* Grid styling to make it look like a technical map */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            {/* Map Roads (Lines) */}
            <svg className="absolute inset-0 w-full h-full text-slate-800" xmlns="http://www.w3.org/2000/svg">
              <path d="M 20 60 Q 150 10, 280 40 T 360 120" fill="none" stroke="#334155" strokeWidth="4" />
              <path d="M 60 140 L 180 80 Q 220 50, 310 130" fill="none" stroke="#334155" strokeWidth="4" />
              <path d="M 120 10 L 120 150" fill="none" stroke="#1e293b" strokeWidth="3" />
              
              {/* Active ambulance tracking path */}
              <path 
                d="M 20 60 Q 150 10, 280 40 T 360 120" 
                fill="none" 
                stroke="#ef4444" 
                strokeWidth="4" 
                strokeDasharray="400" 
                strokeDashoffset={400 - (3.8 * dispatchProgress)}
                className="transition-all duration-300"
              />
            </svg>

            {/* Origin (HOSPITAL / AMBULANCE BAY) Marker */}
            <div className="absolute left-[15px] top-[45px] text-center">
              <div className="w-5 h-5 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center text-[9px] font-bold">A</div>
              <span className="text-[8px] text-slate-500 block font-mono mt-0.5">BAY-2</span>
            </div>

            {/* Moving Ambulance Marker */}
            <div 
              className="absolute transition-all duration-300 z-10 text-red-500"
              style={{
                left: `${15 + (dispatchProgress * 3.2)}px`,
                top: `${45 - (Math.sin(dispatchProgress / 12) * 22)}px`
              }}
            >
              <div className="bg-red-600 text-white p-1.5 rounded-full shadow-lg border-2 border-white animate-pulse">
                <Truck className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Patient Destination Marker */}
            <div className="absolute right-[12px] bottom-[15px] text-center">
              <div className="w-7 h-7 rounded-full bg-red-600/25 border-2 border-red-500 flex items-center justify-center animate-pulse">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
              </div>
              <span className="text-[9px] text-red-400 block font-bold font-mono mt-0.5">YOU</span>
            </div>

            {/* Coordinates / Tech overlay */}
            <div className="absolute left-2.5 bottom-2 bg-slate-950/80 px-2 py-0.5 rounded text-[8px] font-mono text-slate-500 border border-slate-800/80">
              LAT: 37.7749° N | LNG: 122.4194° W
            </div>
            <div className="absolute right-2.5 top-2 bg-slate-950/80 px-2 py-0.5 rounded text-[8px] font-mono text-slate-400 border border-slate-800/80 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>LIVE GPS FEED</span>
            </div>
          </div>

          {/* Ambulance Crew & Contact panel */}
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="bg-slate-800 p-2 rounded-lg text-red-400">
                <Activity className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Assigned Emergency Responder</span>
                <h4 className="font-semibold text-xs text-white">EMT Lead Jack Harris & Nurse Chloe</h4>
                <p className="text-[10px] text-slate-400">Specialty: Critical Resuscitation, Level 3</p>
              </div>
            </div>
            <a href="tel:+15550192" className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-xl transition-colors">
              <Phone className="w-4.5 h-4.5" />
            </a>
          </div>

          {/* Sibling: Share Patient Health Profile to Responders (ABAC Privacy toggle) */}
          <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Heart className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-bold text-slate-200">First Responder Medical Profile</span>
              </div>
              <button 
                onClick={() => setProfileConsent(!profileConsent)}
                className={`w-9 h-5 rounded-full transition-colors relative ${profileConsent ? 'bg-emerald-600' : 'bg-slate-700'}`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${profileConsent ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>

            {profileConsent ? (
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/60 text-xs space-y-1.5 font-mono text-slate-300">
                <div className="grid grid-cols-2 gap-x-2 text-[11px]">
                  <p><span className="text-slate-500">Patient:</span> {activeProfile.name}</p>
                  <p><span className="text-slate-500">Blood Group:</span> <span className="text-red-400 font-bold">{activeProfile.bloodGroup}</span></p>
                </div>
                <p className="text-[10px]"><span className="text-slate-500">Allergies:</span> <span className="text-amber-400">{activeProfile.allergies.join(', ') || 'None'}</span></p>
                <p className="text-[10px]"><span className="text-slate-500">Chronic Diseases:</span> <span className="text-rose-400 font-semibold">{activeProfile.chronicDiseases.join(', ') || 'None'}</span></p>
                <p className="text-[9px] text-emerald-400 leading-tight">✓ Encrypted profile shared with EMT Lead Harris under one-time emergency consent</p>
              </div>
            ) : (
              <div className="p-2 text-center text-[10px] text-slate-500 bg-slate-950 rounded-xl border border-dashed border-slate-800">
                Medical profile sharing deactivated. First responders will lack baseline allergies & chronic health data.
              </div>
            )}
          </div>

          {/* Auto Sibling: Notify family members and emergency contacts */}
          <div className="bg-slate-900/40 p-3 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-sky-400" />
              <span className="text-xs text-slate-300">Broadcasting GPS Alert to Family Contacts</span>
            </div>
            <button 
              onClick={() => setCaregiverNotified(true)}
              className={`text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all ${
                caregiverNotified 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              {caregiverNotified ? '✓ NOTIFIED' : 'NOTIFY NOW'}
            </button>
          </div>

          {/* Recomended Hospital Detail Router */}
          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">Recommended Receiving Hospital</span>
              <span className="text-xs font-mono text-slate-500">Based on {emergencyType}</span>
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-white">{hospital.name}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{hospital.reason}</p>
            </div>
            <div className="flex items-center space-x-2 pt-1 text-xs">
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">Distance: {hospital.distance}</span>
              <span className="bg-slate-800 text-emerald-400 px-2 py-0.5 rounded font-semibold">Trauma ETA: {hospital.eta}</span>
            </div>
          </div>

          {/* Safety termination */}
          <button 
            onClick={onCancel}
            className="w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 py-2.5 rounded-xl text-xs font-bold transition-all"
          >
            Cancel Emergency SOS (False Alarm)
          </button>
        </div>
      )}

    </div>
  );
}
