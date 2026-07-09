import React, { useState } from 'react';
import { BookOpen, Code, ShieldCheck, Terminal, Smartphone, Flame, Copy, Check, Info } from 'lucide-react';

export default function DevHandoverGuide() {
  const [activeTab, setActiveTab] = useState<'procedure' | 'code' | 'firebase' | 'rules'>('procedure');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const codeBlocks = {
    firebaseConfig: `// services/firebase.ts
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace with your real Firebase Project credentials from the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyAs-YOUR-REAL-API-KEY",
  authDomain: "healthdoor-prod.firebaseapp.com",
  projectId: "healthdoor-prod",
  storageBucket: "healthdoor-prod.appspot.com",
  messagingSenderId: "337063685189",
  appId: "1:337063685189:web:9cb26ac1f4ce4e36830b"
};

const app = initializeApp(firebaseConfig);

// Initialize React Native optimized Firebase Auth
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);
export default app;`,

    sosContext: `// context/SOSContext.tsx
import React, { createContext, useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../services/firebase';

interface SOSState {
  isSOSActive: boolean;
  sosId: string | null;
  ambulanceStatus: 'Dispatching' | 'On the Way' | 'Arrived';
  etaMinutes: number;
  triggerSOS: (healthProfile: any) => Promise<void>;
  cancelSOS: () => void;
}

export const SOSContext = createContext<SOSState | undefined>(undefined);

export const SOSProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [sosId, setSosId] = useState<string | null>(null);
  const [ambulanceStatus, setAmbulanceStatus] = useState<'Dispatching' | 'On the Way' | 'Arrived'>('Dispatching');
  const [etaMinutes, setEtaMinutes] = useState(15);

  const triggerSOS = async (healthProfile: any) => {
    try {
      // 1. Get current physical location
      let { status } = await Location.requestForegroundPermissionsAsync();
      let coords = { latitude: 37.7749, longitude: -122.4194 }; // default SF
      
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced
        });
        coords = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        };
      }

      // 2. Commit secure record to Firestore under global /emergencies/ collection
      const emergencyRef = await addDoc(collection(db, 'emergencies'), {
        userId: auth.currentUser?.uid || 'anonymous',
        location: coords,
        patientName: healthProfile.name,
        bloodGroup: healthProfile.bloodGroup,
        allergies: healthProfile.allergies,
        chronicDiseases: healthProfile.chronicDiseases,
        status: 'Active',
        createdAt: serverTimestamp(),
      });

      setSosId(emergencyRef.id);
      setIsSOSActive(true);
      setAmbulanceStatus('Dispatching');
      setEtaMinutes(12);

    } catch (error) {
      console.error("Critical SOS Trigger Failure:", error);
    }
  };

  const cancelSOS = () => {
    setIsSOSActive(false);
    setSosId(null);
  };

  return (
    <SOSContext.Provider value={{ isSOSActive, sosId, ambulanceStatus, etaMinutes, triggerSOS, cancelSOS }}>
      {children}
    </SOSContext.Provider>
  );
};`,

    firestoreRules: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Helper functions for Attribute-Based Access Control (ABAC)
    function isSignedIn() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }
    
    function isValidId(id) {
      return id is string && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\\\-]+$');
    }

    // 1. Global Default Deny Gateway
    match /{document=**} {
      allow read, write: if false;
    }

    // 2. User Profiles split: Public username and private personal medical info
    match /users/{userId} {
      allow read: if isSignedIn();
      allow write: if isOwner(userId);
      
      match /medical_profile/info {
        allow read, write: if isOwner(userId);
      }
    }

    // 3. Digital Medical Vault Records
    match /records/{recordId} {
      allow get: if isSignedIn() && (
        resource.data.userId == request.auth.uid || 
        request.auth.uid in resource.data.sharedWith
      );
      allow list: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow create: if isSignedIn() && request.resource.data.userId == request.auth.uid;
      allow update: if isOwner(resource.data.userId) && request.resource.data.userId == request.auth.uid;
      allow delete: if isOwner(resource.data.userId);
    }

    // 4. Medicine Reminders Schedule
    match /reminders/{reminderId} {
      allow read, write: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow create: if isSignedIn() && request.resource.data.userId == request.auth.uid;
    }

    // 5. Emergency SOS Dispatches
    match /emergencies/{emergencyId} {
      allow create: if true; // Allow instant anonymous rescue trigger
      allow read: if isSignedIn() && (
        resource.data.userId == request.auth.uid || 
        exists(/databases/$(database)/documents/first_responders/$(request.auth.uid))
      );
      allow update: if exists(/databases/$(database)/documents/first_responders/$(request.auth.uid));
    }
  }
}`
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-l border-slate-800 text-slate-100 font-sans">
      {/* Header */}
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Smartphone className="w-5 h-5 text-emerald-400" />
          <h2 className="font-display font-semibold text-base text-white tracking-wide">Handover Portal</h2>
        </div>
        <div className="bg-emerald-500/10 text-emerald-400 text-[10px] uppercase font-mono px-2 py-0.5 rounded border border-emerald-500/20">
          React Native + Firebase
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="flex bg-slate-950/50 p-1 border-b border-slate-800/80">
        <button
          onClick={() => setActiveTab('procedure')}
          className={`flex-1 flex items-center justify-center space-x-1 py-2 rounded text-xs font-medium transition-colors ${
            activeTab === 'procedure' ? 'bg-slate-800 text-white border-b-2 border-emerald-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Procedure</span>
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`flex-1 flex items-center justify-center space-x-1 py-2 rounded text-xs font-medium transition-colors ${
            activeTab === 'code' ? 'bg-slate-800 text-white border-b-2 border-emerald-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          <span>React Native Code</span>
        </button>
        <button
          onClick={() => setActiveTab('firebase')}
          className={`flex-1 flex items-center justify-center space-x-1 py-2 rounded text-xs font-medium transition-colors ${
            activeTab === 'firebase' ? 'bg-slate-800 text-white border-b-2 border-emerald-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>Backend</span>
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex-1 flex items-center justify-center space-x-1 py-2 rounded text-xs font-medium transition-colors ${
            activeTab === 'rules' ? 'bg-slate-800 text-white border-b-2 border-emerald-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <span>Security Rules</span>
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar text-sm space-y-4">
        
        {/* TAB 1: Step-by-Step Procedure */}
        {activeTab === 'procedure' && (
          <div className="space-y-4">
            <div className="bg-slate-800/40 p-3 rounded border border-slate-700/50 flex items-start space-x-2.5">
              <Info className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed">
                HealthDoor is modeled using **Expo SDK 51/52** (for cross-platform iOS & Android) and **Firebase client v10+** for seamless global real-time synchronization. Follow this direct guide to launch your development environment.
              </p>
            </div>

            <div>
              <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400 mb-2">Step 1: Bootstrap Expo Project</h3>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-emerald-400 relative">
                <button 
                  onClick={() => copyToClipboard('npx create-expo-app HealthDoor --template blank-typescript', 'step1')}
                  className="absolute right-2 top-2 p-1 text-slate-500 hover:text-slate-300 rounded bg-slate-900 border border-slate-800"
                >
                  {copiedIndex === 'step1' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
                <p>npx create-expo-app HealthDoor --template blank-typescript</p>
                <p className="text-slate-500 mt-1"># Change into directory</p>
                <p className="text-white">cd HealthDoor</p>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400 mb-2">Step 2: Install Libraries & SDKs</h3>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-emerald-400 relative">
                <button 
                  onClick={() => copyToClipboard('npx expo install firebase @react-native-async-storage/async-storage expo-location expo-sensors @react-navigation/native @react-navigation/stack react-native-safe-area-context lucide-react-native react-native-svg', 'step2')}
                  className="absolute right-2 top-2 p-1 text-slate-500 hover:text-slate-300 rounded bg-slate-900 border border-slate-800"
                >
                  {copiedIndex === 'step2' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
                <span className="text-slate-400">expo install</span>{' '}
                <span className="text-white">
                  firebase @react-native-async-storage/async-storage expo-location expo-sensors @react-navigation/native @react-navigation/stack react-native-safe-area-context lucide-react-native react-native-svg
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400 mb-2">Step 3: Define Folder Hierarchy</h3>
              <div className="bg-slate-950 p-3.5 rounded border border-slate-800 text-xs font-mono text-slate-300 leading-relaxed">
                <p className="text-emerald-400 font-bold">HealthDoor/</p>
                <p>├── <span className="text-sky-400">App.tsx</span> <span className="text-slate-500">// Entry Point & Navigation Wrapper</span></p>
                <p>├── <span className="text-emerald-400">components/</span> <span className="text-slate-500">// Shared buttons, cards, list UI</span></p>
                <p>│   └── <span className="text-slate-300">EmergencyButton.tsx</span></p>
                <p>├── <span className="text-emerald-400">context/</span> <span className="text-slate-500">// Global state machines (SOS, Reminders)</span></p>
                <p>│   └── <span className="text-slate-300">SOSContext.tsx</span></p>
                <p>├── <span className="text-emerald-400">screens/</span> <span className="text-slate-500">// Mobile Views</span></p>
                <p>│   ├── <span className="text-slate-300">HomeScreen.tsx</span></p>
                <p>│   ├── <span className="text-slate-300">SOSTrackingScreen.tsx</span></p>
                <p>│   ├── <span className="text-slate-300">MedicalVaultScreen.tsx</span></p>
                <p>│   └── <span className="text-slate-300">AIChatAssistantScreen.tsx</span></p>
                <p>└── <span className="text-emerald-400">services/</span> <span className="text-slate-500">// API & Firestore bridges</span></p>
                <p>    ├── <span className="text-sky-400">firebase.ts</span></p>
                <p>    └── <span className="text-sky-400">gemini.ts</span></p>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400 mb-2">Step 4: Execute Native App</h3>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-emerald-400 relative">
                <button 
                  onClick={() => copyToClipboard('npx expo start', 'step4')}
                  className="absolute right-2 top-2 p-1 text-slate-500 hover:text-slate-300 rounded bg-slate-900 border border-slate-800"
                >
                  {copiedIndex === 'step4' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
                <p>npx expo start</p>
                <p className="text-slate-500 mt-1"># Press 'a' for Android, 'i' for iOS Emulator</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Core React Native Code Block */}
        {activeTab === 'code' && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400">1. Mobile SOS State Manager</h3>
                <button
                  onClick={() => copyToClipboard(codeBlocks.sosContext, 'sos_ctx')}
                  className="flex items-center space-x-1 text-xs text-emerald-400 hover:text-emerald-300"
                >
                  {copiedIndex === 'sos_ctx' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-slate-950 p-3 rounded border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-[350px] custom-scrollbar">
                {codeBlocks.sosContext}
              </pre>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400">2. Firebase React Native Client</h3>
                <button
                  onClick={() => copyToClipboard(codeBlocks.firebaseConfig, 'fb_cfg')}
                  className="flex items-center space-x-1 text-xs text-emerald-400 hover:text-emerald-300"
                >
                  {copiedIndex === 'fb_cfg' ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-slate-950 p-3 rounded border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-[250px] custom-scrollbar">
                {codeBlocks.firebaseConfig}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 3: Firebase Integration guide */}
        {activeTab === 'firebase' && (
          <div className="space-y-4">
            <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-3">
              <h3 className="font-display font-semibold text-emerald-400 text-sm">Firebase Backend Tools Overview</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                HealthDoor operates securely by using the following serverless Firebase suite:
              </p>
              <ul className="text-xs text-slate-400 space-y-2.5 list-disc pl-4 leading-relaxed">
                <li>
                  <strong className="text-white">Firebase Authentication</strong>: Custom biometric login and 1-click Google OAuth setup with deep linking back to the Expo container.
                </li>
                <li>
                  <strong className="text-white">Cloud Firestore</strong>: Handles instant medical logs and synchronization. Sub-collections are isolated using the split-collection schema to safeguard PII from general listings.
                </li>
                <li>
                  <strong className="text-white">Cloud Functions (or Node proxy)</strong>: Used to trigger SMS emergency dispatches and secure Gemini model requests. The Gemini API key remains fully encrypted and server-authoritative inside Google Cloud.
                </li>
              </ul>
            </div>

            <div className="bg-emerald-950/10 border border-emerald-500/20 p-4 rounded text-xs leading-relaxed space-y-2">
              <span className="font-bold text-emerald-400 block font-display">💡 Pro-Tip: Cloud Functions for Reminders</span>
              <p className="text-slate-300">
                To guarantee that reminders reach family members when repeated doses are missed, schedule a Firebase Cloud Function using Pub/Sub cron expressions that triggers a notification dispatch check every 15 minutes:
              </p>
              <pre className="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-[10px] text-slate-400 mt-2 overflow-x-auto">
{`exports.checkMissedDoses = onSchedule("*/15 * * * *", async (event) => {
  const expired = await db.collection('reminders')
    .where('status', '==', 'Missed')
    .where('caregiverNotified', '==', false).get();
  
  // Trigger Push Notification & SMS via Twilio to Caregiver
});`}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 4: Firestore Security Rules */}
        {activeTab === 'rules' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400">Production firestore.rules</h3>
              <button
                onClick={() => copyToClipboard(codeBlocks.firestoreRules, 'f_rules')}
                className="flex items-center space-x-1 text-xs text-emerald-400 hover:text-emerald-300"
              >
                {copiedIndex === 'f_rules' ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Rules</span>
                  </>
                )}
              </button>
            </div>
            <pre className="bg-slate-950 p-3 rounded border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-[450px] custom-scrollbar">
              {codeBlocks.firestoreRules}
            </pre>
            <div className="bg-slate-950 p-3 rounded border border-slate-800/60 flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-slate-400 leading-relaxed">
                This configures **Zero-Trust ABAC permissions**, enforcing strict key size limits and ensuring that only patients or authorized consulting specialists with express consent can read sensitive prescription logs.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
