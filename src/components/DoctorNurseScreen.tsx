import React, { useState } from 'react';
import { Search, Star, Phone, Video, MessageSquare, MapPin, Calendar, Clock, ChevronRight, User, Stethoscope, Check, Activity, ShieldCheck } from 'lucide-react';
import { Doctor, NurseService } from '../types';
import { INITIAL_DOCTORS, NURSE_SERVICES } from '../data';

interface DoctorNurseProps {
  onBack: () => void;
  onBookSuccess: (title: string, details: string) => void;
  elderMode: boolean;
}

export default function DoctorNurseScreen({ onBack, onBookSuccess, elderMode }: DoctorNurseProps) {
  const [activeSegment, setActiveSegment] = useState<'doctors' | 'nurses'>('doctors');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedNurse, setSelectedNurse] = useState<NurseService | null>(null);
  const [consultationMode, setConsultationMode] = useState<'video' | 'voice' | 'chat' | 'homeVisit' | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-07-10');
  const [bookingTime, setBookingTime] = useState('10:00 AM');

  const specialties = ['All', 'Cardiologist', 'General Physician', 'Endocrinologist (Diabetes)', 'Pulmonologist'];

  const filteredDoctors = INITIAL_DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleDoctorBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor || !consultationMode) return;
    
    const consultLabels = {
      video: 'Online Video Consult',
      voice: 'Online Voice Consult',
      chat: 'Live Private Chat',
      homeVisit: 'Physician Home Visit'
    };

    onBookSuccess(
      "Appointment Confirmed!",
      `Your ${consultLabels[consultationMode]} with ${selectedDoctor.name} is scheduled on ${bookingDate} at ${bookingTime}.`
    );
    setSelectedDoctor(null);
    setConsultationMode(null);
  };

  const handleNurseBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedNurse) return;
    onBookSuccess(
      "Nurse Booking Requested!",
      `A verified nursing specialist will arrive for "${selectedNurse.title}" on ${bookingDate} at ${bookingTime}.`
    );
    setSelectedNurse(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 overflow-y-auto">
      {/* Module Navigation */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4 pt-4 pb-3 sticky top-0 z-10 shadow-md">
        <div className="flex items-center space-x-2 mb-3">
          <button onClick={onBack} className="p-1 -ml-1 rounded hover:bg-white/10">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="font-display font-bold text-lg tracking-wide">Professional Consultations</span>
        </div>

        {/* Toggle Segment */}
        <div className="flex bg-indigo-900/40 p-1 rounded-lg">
          <button 
            onClick={() => { setActiveSegment('doctors'); setSelectedDoctor(null); setSelectedNurse(null); }}
            className={`flex-1 text-center py-1.5 rounded-md text-xs font-semibold transition-all ${activeSegment === 'doctors' ? 'bg-white text-blue-800 shadow-sm' : 'text-indigo-100 hover:text-white'}`}
          >
            Find Doctors
          </button>
          <button 
            onClick={() => { setActiveSegment('nurses'); setSelectedDoctor(null); setSelectedNurse(null); }}
            className={`flex-1 text-center py-1.5 rounded-md text-xs font-semibold transition-all ${activeSegment === 'nurses' ? 'bg-white text-blue-800 shadow-sm' : 'text-indigo-100 hover:text-white'}`}
          >
            Nurse On-Demand
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 space-y-4">
        
        {/* DOCTORS FLOW */}
        {activeSegment === 'doctors' && !selectedDoctor && (
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search specialty, doctor, clinic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm shadow-sm focus:outline-none focus:border-blue-500 text-slate-800"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>

            {/* Specialties Filter Horizontal Scroll */}
            <div className="flex space-x-2 overflow-x-auto pb-1 custom-scrollbar -mx-4 px-4">
              {specialties.map(spec => (
                <button
                  key={spec}
                  onClick={() => setSelectedSpecialty(spec === 'All' ? null : spec)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    (spec === 'All' && !selectedSpecialty) || selectedSpecialty === spec 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {/* Doctor Lists */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Verified Nearby Specialists</h3>
              {filteredDoctors.length === 0 ? (
                <div className="bg-white p-6 rounded-2xl text-center text-slate-500 border border-slate-200">
                  No specialists found. Try adjusting your search.
                </div>
              ) : (
                filteredDoctors.map(doc => (
                  <div 
                    key={doc.id}
                    onClick={() => setSelectedDoctor(doc)}
                    className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-300 transition-colors cursor-pointer flex items-start space-x-3"
                  >
                    <img 
                      src={doc.imageUrl} 
                      alt={doc.name} 
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover object-center bg-slate-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1">
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded uppercase">Verified</span>
                        <div className="flex items-center space-x-0.5 text-amber-500 ml-auto">
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                          <span className="text-xs font-bold">{doc.rating}</span>
                        </div>
                      </div>
                      <h4 className="font-semibold text-sm text-slate-800 mt-1">{doc.name}</h4>
                      <p className="text-xs text-slate-500 font-medium">{doc.specialty}</p>
                      
                      <div className="flex items-center space-x-1.5 text-[11px] text-slate-400 mt-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{doc.hospital}</span>
                      </div>

                      <div className="flex items-center space-x-2 mt-3 pt-2.5 border-t border-slate-100">
                        <span className="text-xs font-bold text-slate-700">${doc.price} <span className="text-slate-400 font-normal">/ consult</span></span>
                        <div className="ml-auto flex space-x-1">
                          {doc.consultationTypes.video && <Video className="w-3.5 h-3.5 text-blue-500" />}
                          {doc.consultationTypes.chat && <MessageSquare className="w-3.5 h-3.5 text-blue-500" />}
                          {doc.consultationTypes.homeVisit && <MapPin className="w-3.5 h-3.5 text-emerald-500" />}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SPECIALIST DETAILED BOOKING VIEW */}
        {activeSegment === 'doctors' && selectedDoctor && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-start space-x-3.5">
              <img 
                src={selectedDoctor.imageUrl} 
                alt={selectedDoctor.name} 
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover object-center bg-slate-200"
              />
              <div>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase">verified specialist</span>
                <h3 className="font-bold text-base text-slate-800 mt-1">{selectedDoctor.name}</h3>
                <p className="text-xs font-semibold text-blue-600">{selectedDoctor.specialty}</p>
                <p className="text-xs text-slate-400 mt-1">{selectedDoctor.experience} Years Experience • {selectedDoctor.hospital}</p>
              </div>
            </div>

            {/* Consulting Channels Selector */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Choose Consultation Channel</span>
              <div className="grid grid-cols-2 gap-2">
                {selectedDoctor.consultationTypes.video && (
                  <button 
                    type="button"
                    onClick={() => setConsultationMode('video')}
                    className={`flex items-center justify-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                      consultationMode === 'video' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    <span>Video Consult</span>
                  </button>
                )}
                {selectedDoctor.consultationTypes.chat && (
                  <button 
                    type="button"
                    onClick={() => setConsultationMode('chat')}
                    className={`flex items-center justify-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                      consultationMode === 'chat' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat Consult</span>
                  </button>
                )}
                {selectedDoctor.consultationTypes.voice && (
                  <button 
                    type="button"
                    onClick={() => setConsultationMode('voice')}
                    className={`flex items-center justify-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                      consultationMode === 'voice' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    <span>Voice Call</span>
                  </button>
                )}
                {selectedDoctor.consultationTypes.homeVisit && (
                  <button 
                    type="button"
                    onClick={() => setConsultationMode('homeVisit')}
                    className={`flex items-center justify-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                      consultationMode === 'homeVisit' ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Home Visit</span>
                  </button>
                )}
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleDoctorBooking} className="space-y-3 pt-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Select Date</label>
                  <input 
                    type="date" 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Select Time Slot</label>
                  <select 
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700"
                    required
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="01:00 PM">01:00 PM</option>
                    <option value="03:30 PM">03:30 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Patient Trust Panel */}
              <div className="bg-blue-50/50 p-2.5 rounded-xl border border-blue-100 flex items-start space-x-2">
                <ShieldCheck className="w-4.5 h-4.5 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-[10px] text-blue-700 leading-relaxed">
                  <strong>E2E Encryption Active</strong>: All video chats, consultation notes, and diagnostics are strictly patient-encrypted. Doctor gains access only with your explicit click consent.
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex space-x-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setSelectedDoctor(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={!consultationMode}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-40"
                >
                  Pay ${selectedDoctor.price} & Book
                </button>
              </div>
            </form>

            {/* Doctor Reviews */}
            <div className="border-t border-slate-100 pt-3 space-y-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Patient Reviews</span>
              {selectedDoctor.reviews.map((rev, idx) => (
                <div key={idx} className="bg-slate-50 p-2.5 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-700">{rev.user}</span>
                    <div className="flex items-center text-amber-500">
                      <Star className="w-3 h-3 fill-amber-500 mr-0.5" />
                      <span className="font-bold text-[10px]">{rev.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-slate-500 leading-relaxed italic">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* NURSES LIST VIEW */}
        {activeSegment === 'nurses' && !selectedNurse && (
          <div className="space-y-4">
            <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-2xl flex items-start space-x-2.5">
              <Activity className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-emerald-800 text-xs uppercase tracking-wide">verified home nursing</h4>
                <p className="text-[11px] text-emerald-600 mt-1 leading-relaxed">
                  Instantly schedule fully accredited and verified medical care nurses. Ideal for post-operative dressings, elderly assistance, or custom daily checkups.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {NURSE_SERVICES.map(service => (
                <div 
                  key={service.id}
                  onClick={() => setSelectedNurse(service)}
                  className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-300 transition-colors cursor-pointer flex items-start justify-between"
                >
                  <div className="space-y-1 flex-1 pr-3">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded uppercase">Highly Elder-Friendly</span>
                      <span className="text-xs font-bold text-slate-700 ml-auto">{service.price}</span>
                    </div>
                    <h4 className="font-semibold text-sm text-slate-800 mt-1">{service.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{service.description}</p>
                    <p className="text-[10px] text-slate-400 font-mono pt-1">Typical Duration: {service.duration}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 self-center" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NURSE SERVICE DETAILED BOOKING */}
        {activeSegment === 'nurses' && selectedNurse && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
            <div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase">On-Demand Medical Nursing</span>
              <h3 className="font-bold text-base text-slate-800 mt-1.5">{selectedNurse.title}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{selectedNurse.description}</p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 block text-[9px] uppercase">Service rate</span>
                <span className="font-bold text-slate-700 text-sm">{selectedNurse.price}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px] uppercase">Duration limit</span>
                <span className="font-bold text-slate-700 text-sm">{selectedNurse.duration}</span>
              </div>
            </div>

            {/* Nurse Booking Form */}
            <form onSubmit={handleNurseBooking} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Dispatch Date</label>
                  <input 
                    type="date" 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase text-slate-400 font-bold tracking-wide">Preferred Time</label>
                  <select 
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700"
                    required
                  >
                    <option value="08:00 AM">08:00 AM (Early morning)</option>
                    <option value="11:30 AM">11:30 AM (Midday)</option>
                    <option value="03:00 PM">03:00 PM (Afternoon checkup)</option>
                    <option value="07:00 PM">07:00 PM (Evening care)</option>
                  </select>
                </div>
              </div>

              {/* Safety Assurances */}
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 space-y-1">
                <span className="text-[9px] uppercase text-slate-400 font-bold tracking-wider block">HealthDoor Professional Standards</span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  All nurses are background checked, fully credentialed with registered nursing certificates, and equipped with fresh sanitization kits, oxygen saturation kits, and custom health tracking tablets.
                </p>
              </div>

              {/* Submit Buttons */}
              <div className="flex space-x-2 pt-1">
                <button 
                  type="button" 
                  onClick={() => setSelectedNurse(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-md"
                >
                  Request Dispatch
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
