import React, { useState } from 'react';
import { User, Users, ShieldAlert, Heart, Eye, Fingerprint, Globe, Smartphone, BellRing, Settings, HelpCircle, ChevronRight, Activity, Plus } from 'lucide-react';
import { FamilyProfile } from '../types';

interface ProfileScreenProps {
  profiles: FamilyProfile[];
  activeProfile: FamilyProfile;
  onChangeProfile: (id: string) => void;
  onAddProfile: (profile: FamilyProfile) => void;
  elderMode: boolean;
  setElderMode: (mode: boolean) => void;
  onBookSuccess: (title: string, details: string) => void;
}

export default function ProfileScreen({
  profiles,
  activeProfile,
  onChangeProfile,
  onAddProfile,
  elderMode,
  setElderMode,
  onBookSuccess
}: ProfileScreenProps) {
  const [activeSegment, setActiveSegment] = useState<'family' | 'settings'>('family');
  const [showAddProfile, setShowAddProfile] = useState(false);

  // Add profile fields
  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState<'Self' | 'Father' | 'Mother' | 'Grandfather' | 'Grandmother' | 'Spouse' | 'Child'>('Spouse');
  const [newAge, setNewAge] = useState(35);
  const [newBlood, setNewBlood] = useState('O-Positive');
  const [newAllergies, setNewAllergies] = useState('');
  const [newMeds, setNewMeds] = useState('');

  const handleAddProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const newProf: FamilyProfile = {
      id: `prof-${Date.now()}`,
      name: newName,
      relation: newRelation,
      age: Number(newAge),
      bloodGroup: newBlood,
      allergies: newAllergies ? newAllergies.split(',').map(s => s.trim()) : [],
      medications: newMeds ? newMeds.split(',').map(s => s.trim()) : [],
      chronicDiseases: []
    };
    onAddProfile(newProf);
    setNewName('');
    setShowAddProfile(false);
    onBookSuccess("Family Profile Added!", `${newName} (${newRelation}) has been registered securely into your family ledger.`);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 overflow-y-auto">
      
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 sticky top-0 z-10 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-indigo-500/30 border-2 border-white flex items-center justify-center text-lg font-bold font-display uppercase">
            {activeProfile.name[0]}
          </div>
          <div>
            <h3 className="font-display font-bold text-base tracking-wide">{activeProfile.name}</h3>
            <span className="text-xs text-indigo-100 font-semibold uppercase bg-indigo-900/30 px-2 py-0.5 rounded">
              Active Patient: {activeProfile.relation}
            </span>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-indigo-900/40 p-1 rounded-lg mt-4 border border-indigo-500/10">
          <button 
            onClick={() => setActiveSegment('family')}
            className={`flex-1 text-center py-1 rounded text-xs font-semibold transition-all ${
              activeSegment === 'family' ? 'bg-white text-blue-800 shadow-sm' : 'text-indigo-100 hover:text-white'
            }`}
          >
            Family Hub ({profiles.length})
          </button>
          <button 
            onClick={() => setActiveSegment('settings')}
            className={`flex-1 text-center py-1 rounded text-xs font-semibold transition-all ${
              activeSegment === 'settings' ? 'bg-white text-blue-800 shadow-sm' : 'text-indigo-100 hover:text-white'
            }`}
          >
            Preferences
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4">
        
        {/* FAMILY HUB SEGMENT */}
        {activeSegment === 'family' && (
          <div className="space-y-4">
            
            {/* Swapping Active Patient Profile */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Switch Active Patient</h3>
                <button 
                  onClick={() => setShowAddProfile(!showAddProfile)}
                  className="text-xs font-bold text-blue-600 flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Member</span>
                </button>
              </div>

              {/* Add Profile Inline Form */}
              {showAddProfile && (
                <form onSubmit={handleAddProfileSubmit} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-md space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. John deyt"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Relation</label>
                      <select 
                        value={newRelation}
                        onChange={(e) => setNewRelation(e.target.value as any)}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                      >
                        <option value="Spouse">Spouse</option>
                        <option value="Father">Father</option>
                        <option value="Mother">Mother</option>
                        <option value="Grandfather">Grandfather</option>
                        <option value="Grandmother">Grandmother</option>
                        <option value="Child">Child</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Age</label>
                      <input 
                        type="number" 
                        value={newAge}
                        onChange={(e) => setNewAge(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Blood Group</label>
                      <select 
                        value={newBlood}
                        onChange={(e) => setNewBlood(e.target.value)}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                      >
                        <option value="O-Positive">O-Positive</option>
                        <option value="O-Negative">O-Negative</option>
                        <option value="A-Positive">A-Positive</option>
                        <option value="B-Negative">B-Negative</option>
                        <option value="AB-Positive">AB-Positive</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Allergies (comma separated)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Shellfish, Penicillin"
                      value={newAllergies}
                      onChange={(e) => setNewAllergies(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800"
                    />
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-xs font-bold shadow">
                    Save Profile
                  </button>
                </form>
              )}

              {/* Profiles listing */}
              <div className="space-y-2.5">
                {profiles.map(p => (
                  <div 
                    key={p.id}
                    onClick={() => onChangeProfile(p.id)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      p.id === activeProfile.id 
                        ? 'bg-blue-50 border-blue-500 shadow-sm' 
                        : 'bg-white border-slate-200 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs uppercase ${
                        p.id === activeProfile.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {p.name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-800">{p.name}</h4>
                        <p className="text-[10px] text-slate-400 font-medium">Relation: {p.relation} • Age: {p.age}</p>
                      </div>
                    </div>
                    {p.id === activeProfile.id && (
                      <span className="text-[9px] font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full uppercase">
                        selected
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Profile Detailed Clinical Ledger */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/85 shadow-sm space-y-3.5">
              <h4 className="font-display font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
                {activeProfile.name}'s Medical Profile
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400">Blood Group</span>
                  <p className="font-bold text-red-600 text-sm mt-0.5">{activeProfile.bloodGroup}</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400">Insurance ID</span>
                  <p className="font-semibold text-slate-700 font-mono mt-0.5 truncate">{activeProfile.insuranceId || 'Not Linked'}</p>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Active Chronic Illnesses</span>
                <p className="font-bold text-slate-700">
                  {activeProfile.chronicDiseases.join(', ') || 'No chronic issues recorded.'}
                </p>
              </div>
              <div className="space-y-1 text-xs">
                <span className="text-[9px] uppercase font-bold text-slate-400 block">Critical Allergies</span>
                <p className="font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100 mt-1">
                  {activeProfile.allergies.join(', ') || 'None reported.'}
                </p>
              </div>
            </div>

          </div>
        )}

        {/* PREFERENCES & ACCESSIBILITY SEGMENT */}
        {activeSegment === 'settings' && (
          <div className="space-y-4">
            
            {/* Accessibility Segment */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
              <h3 className="font-display font-bold text-sm text-slate-800">Accessibility Settings</h3>
              
              {/* Sibling Toggle Elderly Mode */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h4 className="font-semibold text-xs text-slate-800">Elderly Friendly Mode</h4>
                  <p className="text-[10px] text-slate-400">Increases text sizing, optimizes touch targets & boosts alert contrast</p>
                </div>
                <button 
                  onClick={() => {
                    setElderMode(!elderMode);
                    onBookSuccess(
                      elderMode ? "Elderly Mode Deactivated" : "Elderly Mode Active!",
                      elderMode ? "Standard user typography restored." : "Text resized & target padding expanded for better legibility."
                    );
                  }}
                  className={`w-10 h-6 rounded-full transition-colors relative ${elderMode ? 'bg-blue-600' : 'bg-slate-200'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${elderMode ? 'right-1' : 'left-1'}`} />
                </button>
              </div>

              {/* Language selection */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-xs text-slate-800">Interface Language</h4>
                  <p className="text-[10px] text-slate-400">Primary app-wide voice & text translator</p>
                </div>
                <select className="bg-slate-50 border border-slate-200 text-xs rounded-lg p-1.5 font-bold text-slate-600">
                  <option value="en">English (US)</option>
                  <option value="es">Español (ES)</option>
                  <option value="hi">हिन्दी (IN)</option>
                </select>
              </div>
            </div>

            {/* Privacy & Trust Lock */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
              <h3 className="font-display font-bold text-sm text-slate-800">Security & Clinical Consent</h3>
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Fingerprint className="w-4 h-4 text-slate-400" />
                  <div>
                    <h4 className="font-semibold text-xs text-slate-800">Biometric Protection</h4>
                    <p className="text-[10px] text-slate-400">Secure face & touch vault authorization</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="w-4.5 h-4.5 accent-blue-600" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <div>
                    <h4 className="font-semibold text-xs text-slate-800">E2E Ledger Locks</h4>
                    <p className="text-[10px] text-slate-400">Patient-controlled doctor keys permissions</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="w-4.5 h-4.5 accent-blue-600" />
              </div>
            </div>

            {/* Future Integrations Showcase */}
            <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 space-y-3">
              <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/10 uppercase font-mono">
                Future Integrations Roadmap
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                HealthDoor operates ready for advanced telemetry. Future builds support:
              </p>
              <div className="space-y-2 text-[11px] text-slate-400 font-medium">
                <p className="flex items-center"><ChevronRight className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Smartwatch & vital tracker sync triggers</p>
                <p className="flex items-center"><ChevronRight className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Real-time regional ICU bed vacancy feeds</p>
                <p className="flex items-center"><ChevronRight className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Blood donor coordination mapping boards</p>
                <p className="flex items-center"><ChevronRight className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Interactive private insurance claim portals</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
