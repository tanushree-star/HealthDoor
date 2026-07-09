import React, { useState, useEffect } from 'react';
import { MapPin, Truck, Phone, MessageSquare, Clock, ShieldCheck, ChevronRight, Compass, HelpCircle } from 'lucide-react';

export interface TrackingItem {
  id: string;
  type: 'Ambulance' | 'Doctor Home Visit' | 'Nurse Travel' | 'Medicine Delivery';
  status: 'Dispatched' | 'On the Way' | 'Arrived' | 'Completed';
  eta: string;
  workerName: string;
  workerPhone: string;
  vehicleNo: string;
  progress: number; // 0 to 100 for line animation
}

interface TrackingScreenProps {
  onBackToHome: () => void;
  onBookSuccess: (title: string, details: string) => void;
}

export default function TrackingScreen({ onBackToHome, onBookSuccess }: TrackingScreenProps) {
  const [items, setItems] = useState<TrackingItem[]>([
    {
      id: "track-1",
      type: "Medicine Delivery",
      status: "On the Way",
      eta: "14 Mins",
      workerName: "Rider Samuel K.",
      workerPhone: "+1 (555) 018-992",
      vehicleNo: "M-E-BIKE-3392",
      progress: 45
    },
    {
      id: "track-2",
      type: "Nurse Travel",
      status: "Dispatched",
      eta: "28 Mins",
      workerName: "RN Chloe Simmons",
      workerPhone: "+1 (555) 019-114",
      vehicleNo: "S-TOYOTA-2041",
      progress: 10
    }
  ]);
  const [selectedItem, setSelectedItem] = useState<TrackingItem | null>(items[0]);

  // Animate the selected progress tracker dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prevItems => prevItems.map(item => {
        if (item.status === 'Completed') return item;
        const nextProgress = item.progress + 2;
        if (nextProgress >= 100) {
          return { ...item, progress: 100, status: 'Arrived', eta: 'Arrived' };
        }
        return { ...item, progress: nextProgress };
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync selected item
  useEffect(() => {
    if (selectedItem) {
      const updated = items.find(i => i.id === selectedItem.id);
      if (updated) setSelectedItem(updated);
    }
  }, [items]);

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 overflow-y-auto">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 sticky top-0 z-10 shadow-md">
        <h2 className="font-display font-bold text-lg tracking-wide">Live Dispatch Map</h2>
        <p className="text-[11px] text-blue-100 mt-1 leading-relaxed">
          Monitor your active medical teams, medications delivery, and nursing vehicles in real-time.
        </p>
      </div>

      <div className="flex-1 p-4 space-y-4">
        
        {/* ACTIVE SELECTOR MAP CARD */}
        {selectedItem && (
          <div className="space-y-4">
            
            {/* Map Frame (custom vector line map animation) */}
            <div className="relative h-44 bg-slate-900 rounded-3xl overflow-hidden shadow-inner border border-slate-800">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:14px_14px]"></div>
              
              <svg className="absolute inset-0 w-full h-full text-slate-800" xmlns="http://www.w3.org/2000/svg">
                <path d="M 30 20 L 120 70 L 220 50 Q 260 110, 310 130" fill="none" stroke="#1e293b" strokeWidth="4" />
                <path d="M 10 130 L 150 90 L 280 20" fill="none" stroke="#1e293b" strokeWidth="4" />
                
                {/* Highlight Active progress path */}
                <path 
                  d="M 30 20 L 120 70 L 220 50 Q 260 110, 310 130" 
                  fill="none" 
                  stroke="#3b82f6" 
                  strokeWidth="4" 
                  strokeDasharray="400" 
                  strokeDashoffset={400 - (3.8 * selectedItem.progress)}
                  className="transition-all duration-300"
                />
              </svg>

              {/* Courier Vehicle Marker */}
              <div 
                className="absolute transition-all duration-300 z-10"
                style={{
                  left: `${15 + (selectedItem.progress * 2.8)}px`,
                  top: `${20 + (Math.sin(selectedItem.progress / 10) * 40)}px`
                }}
              >
                <div className="bg-blue-600 text-white p-2 rounded-full shadow-lg border-2 border-white animate-pulse">
                  <Truck className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Patient Destination Marker */}
              <div className="absolute right-4 bottom-4 text-center">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center animate-ping">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                </div>
              </div>

              <div className="absolute left-2.5 bottom-2 bg-slate-950/80 px-2 py-0.5 rounded text-[8px] font-mono text-slate-500 border border-slate-800/80 flex items-center space-x-1">
                <Compass className="w-2.5 h-2.5 text-blue-500" />
                <span>GPS ACCURACY: &lt;5M</span>
              </div>
            </div>

            {/* Selected item dispatcher stats card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase">
                    Active Delivery
                  </span>
                  <h3 className="font-bold text-base text-slate-800 mt-1">{selectedItem.type}</h3>
                  <div className="flex items-center space-x-1 text-xs text-slate-400 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>ETA: <strong className="text-blue-600 font-bold">{selectedItem.eta}</strong></span>
                  </div>
                </div>
                
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  selectedItem.status === 'Arrived' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
                }`}>
                  {selectedItem.status}
                </span>
              </div>

              {/* Progress bar info */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                  <span>Progress Route</span>
                  <span>{Math.round(selectedItem.progress)}% Completed</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${selectedItem.progress}%` }}></div>
                </div>
              </div>

              {/* Rider / Nurse contact detail */}
              <div className="bg-slate-50 p-3 rounded-2xl flex items-center justify-between border border-slate-100">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wide block">Assigned Delivery Contact</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">{selectedItem.workerName}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">Vehicle: {selectedItem.vehicleNo}</p>
                </div>

                <div className="flex space-x-2">
                  <a href={`tel:${selectedItem.workerPhone}`} className="bg-white hover:bg-slate-100 p-2 rounded-xl border border-slate-200 text-slate-600 shadow-sm">
                    <Phone className="w-4 h-4" />
                  </a>
                  <button 
                    onClick={() => onBookSuccess("Secure Chat Initiated!", "Your private chat channel with the courier is active and encrypted.")}
                    className="bg-white hover:bg-slate-100 p-2 rounded-xl border border-slate-200 text-slate-600 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Support contact info */}
              <div className="bg-blue-50/40 p-3 rounded-2xl border border-blue-100/50 flex items-start space-x-2.5">
                <HelpCircle className="w-4.5 h-4.5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-blue-800 text-[11px] uppercase tracking-wide">Need Instant Coordinator Help?</h4>
                  <p className="text-[10px] text-blue-600 mt-1 leading-relaxed">
                    Have questions about medication substitution or nurse delays? Connect directly with our **24/7 Clinical Support Helpdesk** at any time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LIST OF OTHER ACTIVE DISPATCHES */}
        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold">Other Active Dispatches</h3>
          {items.map(item => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`bg-white p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                selectedItem?.id === item.id ? 'border-blue-500 shadow-sm' : 'border-slate-100 hover:border-blue-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                  <Truck className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-slate-800">{item.type}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">ETA: {item.eta} • {item.workerName}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
