import React, { useState, useEffect } from 'react';
import { HeartPulse, Activity, User, Phone, MapPin, Calculator, AlertCircle, CheckCircle2, CreditCard } from 'lucide-react';

const parseNumber = (value, parser) => {
  const parsed = parser(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export default function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    phone: '',
    systolic: '',
    diastolic: '',
    bloodSugar: '',
    sugarType: 'random',
    weight: '',
    height: '',
  });

  const [assessment, setAssessment] = useState({
    bmi: null,
    bmiCategory: '',
    bpStatus: '',
    sugarStatus: '',
    overallRisk: 'pending',
  });
  const [saveMessage, setSaveMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    evaluateVitals();
    setSaveMessage('Patient record saved successfully.');
    console.log('Saved patient data:', formData);
  };

  useEffect(() => {
    evaluateVitals();
  }, [formData.systolic, formData.diastolic, formData.bloodSugar, formData.sugarType, formData.weight, formData.height]);

  const evaluateVitals = () => {
    const newAssessment = {
      bmi: null,
      bmiCategory: '',
      bpStatus: '',
      sugarStatus: '',
      overallRisk: 'low',
    };
    let riskFlags = 0;

    const weight = parseNumber(formData.weight, parseFloat);
    const heightCm = parseNumber(formData.height, parseFloat);
    if (weight !== null && heightCm !== null && heightCm > 0) {
      const heightInMeters = heightCm / 100;
      const bmi = Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
      newAssessment.bmi = bmi;

      if (bmi < 18.5) newAssessment.bmiCategory = 'Underweight';
      else if (bmi < 25) newAssessment.bmiCategory = 'Normal';
      else if (bmi < 30) {
        newAssessment.bmiCategory = 'Overweight';
        riskFlags += 1;
      } else {
        newAssessment.bmiCategory = 'Obese';
        riskFlags += 2;
      }
    }

    const sys = parseNumber(formData.systolic, (value) => parseInt(value, 10));
    const dia = parseNumber(formData.diastolic, (value) => parseInt(value, 10));
    if (sys !== null && dia !== null) {
      if (sys >= 180 || dia >= 120) {
        newAssessment.bpStatus = 'Hypertensive Crisis';
        riskFlags += 3;
      } else if (sys >= 140 || dia >= 90) {
        newAssessment.bpStatus = 'Hypertension Stage 2';
        riskFlags += 2;
      } else if (sys >= 130 || dia >= 80) {
        newAssessment.bpStatus = 'Hypertension Stage 1';
        riskFlags += 1;
      } else if (sys < 90 || dia < 60) {
        newAssessment.bpStatus = 'Hypotension';
        riskFlags += 1;
      } else {
        newAssessment.bpStatus = 'Normal';
      }
    }

    const sugar = parseNumber(formData.bloodSugar, parseFloat);
    if (sugar !== null) {
      if (formData.sugarType === 'fasting') {
        if (sugar >= 7.0) {
          newAssessment.sugarStatus = 'High (Diabetic Risk)';
          riskFlags += 2;
        } else if (sugar >= 5.6) {
          newAssessment.sugarStatus = 'Pre-diabetic';
          riskFlags += 1;
        } else {
          newAssessment.sugarStatus = 'Normal';
        }
      } else {
        if (sugar >= 11.1) {
          newAssessment.sugarStatus = 'High (Diabetic Risk)';
          riskFlags += 2;
        } else if (sugar >= 7.8) {
          newAssessment.sugarStatus = 'Elevated';
          riskFlags += 1;
        } else {
          newAssessment.sugarStatus = 'Normal';
        }
      }
    }

    const hasAnyVital = sys !== null || dia !== null || sugar !== null || newAssessment.bmi !== null;
    if (!hasAnyVital) {
      newAssessment.overallRisk = 'pending';
    } else if (riskFlags >= 3) {
      newAssessment.overallRisk = 'high';
    } else if (riskFlags >= 1) {
      newAssessment.overallRisk = 'moderate';
    } else {
      newAssessment.overallRisk = 'low';
    }

    setAssessment(newAssessment);
  };

  const getStatusColor = (status) => {
    if (!status) return 'bg-slate-100 text-slate-500';
    if (status.includes('Normal')) return 'bg-teal-100 text-teal-800 border-teal-200';
    if (status.includes('Stage 1') || status.includes('Pre') || status.includes('Overweight') || status.includes('Elevated')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (status.includes('Stage 2') || status.includes('High') || status.includes('Obese')) return 'bg-orange-100 text-orange-800 border-orange-200';
    if (status.includes('Crisis')) return 'bg-red-100 text-red-800 border-red-200 font-bold';
    return 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-12">
      <header className="bg-blue-800 text-white shadow-md rounded-b-xl mb-6">
        <div className="max-w-3xl mx-auto px-4 py-5 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Activity className="h-6 w-6 text-teal-300" />
              Afya-Screen Pro
            </h1>
            <p className="text-blue-200 text-sm mt-1 flex items-center gap-1">
              <MapPin className="h-3 w-3" /> NCD Community Camp - Kibera
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">Volunteer: Jane Doe</p>
              <p className="text-xs text-blue-300">Med Student, Year 4</p>
            </div>
            <div className="h-10 w-10 bg-teal-500 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white">
              JD
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <form onSubmit={handleSubmit}>
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Patient Registration & Vitals
              </h2>
            </div>

            <div className="p-6 space-y-8">
            <section>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2">1. Demographics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800" placeholder="e.g. Kamau" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800" placeholder="e.g. Omondi" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800" placeholder="Years" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800 bg-white">
                      <option value="">Select...</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
                    <Phone className="h-4 w-4 text-slate-400" /> Phone Number (For Follow-up)
                  </label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800" placeholder="07XX XXX XXX" />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 border-b pb-2 flex justify-between items-center">
                2. Clinical Vitals
                <span className="text-xs normal-case text-slate-400 font-normal italic">Auto-calculates risk</span>
              </h3>

              <div className="space-y-6">
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                  <div className="flex justify-between items-start mb-3">
                    <label className="block text-sm font-medium text-slate-800 flex items-center gap-1.5">
                      <HeartPulse className="h-4 w-4 text-red-500" /> Blood Pressure (mmHg)
                    </label>
                    {assessment.bpStatus && (
                      <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(assessment.bpStatus)}`}>
                        {assessment.bpStatus}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="number" name="systolic" value={formData.systolic} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 text-center focus:ring-2 focus:ring-blue-500 text-slate-800 text-lg font-semibold" placeholder="Sys" />
                    <span className="text-slate-400 text-2xl font-light">/</span>
                    <input type="number" name="diastolic" value={formData.diastolic} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 text-center focus:ring-2 focus:ring-blue-500 text-slate-800 text-lg font-semibold" placeholder="Dia" />
                  </div>
                </div>

                <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex gap-4 items-center">
                      <label className="block text-sm font-medium text-slate-800">Blood Sugar (mmol/L)</label>
                      <select name="sugarType" value={formData.sugarType} onChange={handleChange} className="text-xs rounded-md border-slate-200 border p-1 bg-white text-slate-600 focus:ring-teal-500">
                        <option value="random">Random (RBS)</option>
                        <option value="fasting">Fasting (FBS)</option>
                      </select>
                    </div>
                    {assessment.sugarStatus && (
                      <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(assessment.sugarStatus)}`}>
                        {assessment.sugarStatus}
                      </span>
                    )}
                  </div>
                  <input type="number" step="0.1" name="bloodSugar" value={formData.bloodSugar} onChange={handleChange} className="w-full sm:w-1/2 rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-teal-500 text-slate-800 text-lg font-semibold" placeholder="e.g. 5.5" />
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-start mb-3">
                    <label className="block text-sm font-medium text-slate-800 flex items-center gap-1.5">
                      <Calculator className="h-4 w-4 text-slate-500" /> Body Metrics
                    </label>
                    {assessment.bmi !== null && (
                      <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(assessment.bmiCategory)}`}>
                        BMI: {assessment.bmi} ({assessment.bmiCategory})
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Weight (kg)</label>
                      <input type="number" step="0.1" name="weight" value={formData.weight} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 text-slate-800" placeholder="e.g. 70" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Height (cm)</label>
                      <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 text-slate-800" placeholder="e.g. 175" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {saveMessage && (
            <div className="px-6 pb-4 text-sm text-emerald-400">
              {saveMessage}
            </div>
          )}

          <div className="bg-slate-800 p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {assessment.overallRisk === 'pending' && (
                <div className="flex items-center gap-2 text-slate-400">
                  <Activity className="h-5 w-5" /> <span className="text-sm font-medium">Awaiting Vitals...</span>
                </div>
              )}
              {assessment.overallRisk === 'low' && (
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" /> <span className="text-sm font-medium">Low Risk Patient</span>
                </div>
              )}
              {assessment.overallRisk === 'moderate' && (
                <div className="flex items-center gap-2 text-yellow-400">
                  <AlertCircle className="h-5 w-5" /> <span className="text-sm font-medium">Moderate Risk - Needs Counseling</span>
                </div>
              )}
              {assessment.overallRisk === 'high' && (
                <div className="flex items-center gap-2 text-red-400">
                  <AlertCircle className="h-6 w-6 animate-pulse" /> <span className="text-sm font-bold uppercase tracking-wider">High Risk - Escalate</span>
                </div>
              )}
            </div>

            <div className="flex w-full sm:w-auto gap-3">
              <button
                type="button"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#4CAF50] hover:bg-[#45a049] text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-[#4CAF50] focus:ring-offset-slate-800"
                onClick={() => alert("M-Pesa API Flow Triggered. This will prompt the patient's phone for payment verification.")}
              >
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">Pay Sub</span>
                <span className="sm:hidden">M-Pesa</span>
              </button>

              <button
                type="submit"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-md focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 focus:ring-offset-slate-800"
              >
                Save & Assess
              </button>
            </div>
          </div>
          </form>
        </div>
      </main>
    </div>
  );
}
