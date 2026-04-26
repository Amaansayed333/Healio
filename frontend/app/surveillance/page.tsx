'use client'

import { useState } from 'react'
import { AlertTriangle, TrendingUp, Clock, Activity, Users, AlertCircle, CheckCircle2, X } from 'lucide-react'

interface ClusterData {
  id: string
  totalPatients: number
  commonSymptoms: string[]
  severityDistribution: {
    mild: number
    moderate: number
    severe: number
  }
  firstDetected: string
  confidenceScore: number
  detectedSymptoms: {
    fever: number
    rash: number
    breathlessness: number
    cough: number
    fatigue: number
  }
}

interface TimelineEvent {
  time: string
  patients: number
  cumulativePatients: number
}

export default function SurveillanceDashboard() {
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportStatus, setReportStatus] = useState<'idle' | 'submitted' | 'success'>('idle')
  const [outbreakId] = useState('OB-2026-0427-001')

  // Mock outbreak data - triggered when 20+ patients with similar symptoms
  const clusterData: ClusterData = {
    id: outbreakId,
    totalPatients: 24,
    commonSymptoms: ['Fever', 'Cough', 'Breathlessness', 'Fatigue'],
    severityDistribution: {
      mild: 8,
      moderate: 12,
      severe: 4
    },
    firstDetected: '2026-04-26 14:32:00',
    confidenceScore: 87.5,
    detectedSymptoms: {
      fever: 92,
      rash: 45,
      breathlessness: 68,
      cough: 88,
      fatigue: 76
    }
  }

  // Timeline data showing cluster growth over 24 hours
  const timelineData: TimelineEvent[] = [
    { time: '00:00', patients: 1, cumulativePatients: 1 },
    { time: '04:00', patients: 2, cumulativePatients: 3 },
    { time: '08:00', patients: 4, cumulativePatients: 7 },
    { time: '12:00', patients: 6, cumulativePatients: 13 },
    { time: '16:00', patients: 8, cumulativePatients: 21 },
    { time: '20:00', patients: 3, cumulativePatients: 24 }
  ]

  const possibleCauses = [
    'Viral respiratory infection cluster (likely respiratory syncytial virus)',
    'Environmental exposure or foodborne pathogen outbreak',
    'Community gathering event correlation'
  ]

  const handleReportClick = () => {
    setReportStatus('idle')
    setShowReportModal(true)
  }

  const handleSubmitReport = () => {
    setReportStatus('submitted')
    setTimeout(() => {
      setReportStatus('success')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-100/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <h1 className="text-2xl font-bold text-gray-900">
              🏥 Healio Surveillance Dashboard
            </h1>
            <p className="text-sm text-gray-600 mt-1">Real-time AI outbreak detection & monitoring</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

          {/* HERO ALERT BANNER */}
          <div className="
            bg-gradient-to-r from-red-50 via-orange-50 to-yellow-50
            border-2 border-red-300
            rounded-3xl
            p-8
            shadow-lg
            relative overflow-hidden
          ">
            {/* Animated background accent */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>

            <div className="relative z-10 grid lg:grid-cols-3 gap-8 items-start">
              {/* Left: Alert details */}
              <div className="lg:col-span-2">
                <div className="flex items-start gap-4 mb-6">
                  <div className="
                    flex items-center justify-center
                    w-16 h-16
                    rounded-full
                    bg-red-600
                    text-white
                    flex-shrink-0
                    animate-pulse
                  ">
                    <AlertTriangle size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-red-900 mb-2">
                      ⚠️ Probable Outbreak Detected
                    </h2>
                    <p className="text-lg text-red-700 font-semibold">
                      Clustered patients: <span className="text-2xl font-bold text-red-600">24+</span>
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/70 rounded-xl p-4 border border-red-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">First Detection</p>
                    <p className="text-lg font-bold text-gray-900">2026-04-26 14:32</p>
                    <p className="text-xs text-gray-600 mt-1">~10 hours ago</p>
                  </div>
                  <div className="bg-white/70 rounded-xl p-4 border border-red-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">AI Confidence</p>
                    <p className="text-lg font-bold text-red-600">87.5%</p>
                    <div className="w-full bg-gray-300 rounded-full h-2 mt-2">
                      <div className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full" style={{ width: '87.5%' }}></div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-red-800 italic">
                  Outbreak detected when symptom cluster reached significance threshold. Immediate escalation recommended.
                </p>
              </div>

              {/* Right: Action buttons */}
              <div className="space-y-3">
                <button className="
                  w-full
                  bg-gradient-to-r from-emerald-600 to-green-600
                  hover:from-emerald-700 hover:to-green-700
                  text-white
                  font-bold
                  py-4
                  rounded-xl
                  transition
                  shadow-lg
                  flex items-center justify-center gap-2
                ">
                  <Activity size={20} />
                  View Cluster
                </button>
                <button
                  onClick={handleReportClick}
                  className="
                    w-full
                    bg-gradient-to-r from-orange-600 to-red-600
                    hover:from-orange-700 hover:to-red-700
                    text-white
                    font-bold
                    py-4
                    rounded-xl
                    transition
                    shadow-lg
                    flex items-center justify-center gap-2
                  "
                >
                  <AlertCircle size={20} />
                  Report to PHC
                </button>
              </div>
            </div>
          </div>

          {/* CLUSTER SUMMARY CARDS */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Cluster Summary</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {/* Affected Patients */}
              <div className="
                bg-white border-2 border-emerald-200 rounded-2xl p-6
                hover:shadow-lg transition
              ">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-gray-600">AFFECTED PATIENTS</p>
                  <Users size={20} className="text-emerald-600" />
                </div>
                <p className="text-4xl font-bold text-emerald-600 mb-2">{clusterData.totalPatients}</p>
                <p className="text-xs text-gray-600">Within 24-hour window</p>
              </div>

              {/* Severity: Moderate */}
              <div className="
                bg-white border-2 border-orange-200 rounded-2xl p-6
                hover:shadow-lg transition
              ">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-gray-600">SEVERITY TREND</p>
                  <TrendingUp size={20} className="text-orange-600" />
                </div>
                <p className="text-4xl font-bold text-orange-600 mb-2">
                  {clusterData.severityDistribution.moderate}
                </p>
                <p className="text-xs text-gray-600">Moderate severity cases</p>
              </div>

              {/* Common Symptoms Count */}
              <div className="
                bg-white border-2 border-blue-200 rounded-2xl p-6
                hover:shadow-lg transition
              ">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-gray-600">COMMON SYMPTOMS</p>
                  <Activity size={20} className="text-blue-600" />
                </div>
                <p className="text-4xl font-bold text-blue-600 mb-2">{clusterData.commonSymptoms.length}</p>
                <p className="text-xs text-gray-600">{clusterData.commonSymptoms.join(', ')}</p>
              </div>

              {/* First Detected */}
              <div className="
                bg-white border-2 border-purple-200 rounded-2xl p-6
                hover:shadow-lg transition
              ">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-gray-600">FIRST DETECTED</p>
                  <Clock size={20} className="text-purple-600" />
                </div>
                <p className="text-sm font-bold text-purple-600 mb-2">2026-04-26</p>
                <p className="text-xs text-gray-600">14:32 UTC</p>
              </div>
            </div>
          </div>

          {/* TIMELINE SECTION */}
          <div className="
            bg-white rounded-2xl border border-gray-200 p-8
            shadow-lg
          ">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Cluster Growth Timeline (24 Hours)</h3>

            <div className="space-y-4">
              {timelineData.map((event, idx) => {
                const maxPatients = Math.max(...timelineData.map(e => e.cumulativePatients))
                const barWidth = (event.cumulativePatients / maxPatients) * 100

                return (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-16 font-bold text-sm text-gray-600">{event.time}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="relative h-8 flex-1 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-green-500 transition-all duration-500"
                            style={{ width: `${barWidth}%` }}
                          ></div>
                        </div>
                        <div className="text-right w-32">
                          <p className="font-bold text-gray-900">
                            +{event.patients} / {event.cumulativePatients} total
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                ℹ️ Outbreak threshold triggered at <span className="font-bold">21 cumulative cases</span>. Current alert status: <span className="font-bold text-red-600">ACTIVE</span>
              </p>
            </div>
          </div>

          {/* SYMPTOM PATTERN VISUALIZATION */}
          <div className="
            bg-white rounded-2xl border border-gray-200 p-8
            shadow-lg
          ">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Symptom Pattern Analysis</h3>

            <div className="space-y-5">
              {Object.entries(clusterData.detectedSymptoms).map(([symptom, percentage]) => (
                <div key={symptom}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-gray-700 capitalize">{symptom}</p>
                    <p className="text-lg font-bold text-emerald-600">{percentage}%</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-500 transition-all duration-700"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-200">
              <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                <p className="text-xs font-semibold text-emerald-700 uppercase mb-2">Primary Symptoms</p>
                <p className="text-sm text-gray-800">Fever (92%) & Cough (88%) indicate respiratory infection</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                <p className="text-xs font-semibold text-orange-700 uppercase mb-2">Secondary Pattern</p>
                <p className="text-sm text-gray-800">Rash (45%) suggests viral origin, not bacterial</p>
              </div>
            </div>
          </div>

          {/* AI OUTBREAK EXPLANATION CARD */}
          <div className="
            bg-gradient-to-br from-blue-50 to-indigo-50
            border-2 border-blue-200
            rounded-2xl
            p-8
            shadow-lg
          ">
            <div className="flex items-start gap-4">
              <div className="
                flex items-center justify-center
                w-12 h-12
                rounded-full
                bg-blue-600
                text-white
                flex-shrink-0
              ">
                <Activity size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  AI Probable Outbreak Analysis
                </h3>
                <div className="space-y-2 mb-4">
                  {possibleCauses.map((cause, idx) => (
                    <div key={idx} className="flex gap-3 text-sm text-gray-800">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{cause}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white/60 rounded-lg p-4 border border-blue-200">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Recommendation:</span> Escalate to PHC surveillance unit for epidemiological investigation and community health intervention.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MONITORING BADGES */}
          <div className="
            bg-white rounded-2xl border border-gray-200 p-6
            shadow-lg
          ">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Surveillance Status</h3>
            <div className="flex flex-wrap gap-3">
              <div className="
                inline-flex items-center gap-2
                bg-red-50 border border-red-200 rounded-full px-4 py-2
              ">
                <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></div>
                <span className="text-sm font-semibold text-red-700">Active Monitoring</span>
              </div>
              <div className="
                inline-flex items-center gap-2
                bg-orange-50 border border-orange-200 rounded-full px-4 py-2
              ">
                <TrendingUp size={16} className="text-orange-600" />
                <span className="text-sm font-semibold text-orange-700">Growth Alert</span>
              </div>
              <div className="
                inline-flex items-center gap-2
                bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2
              ">
                <CheckCircle2 size={16} className="text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-700">AI Analysis Complete</span>
              </div>
              <div className="
                inline-flex items-center gap-2
                bg-blue-50 border border-blue-200 rounded-full px-4 py-2
              ">
                <Activity size={16} className="text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Real-time Processing</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* REPORT TO PHC MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="
            bg-white rounded-3xl shadow-2xl p-8
            max-w-md w-full
            border border-gray-100
            animate-in fade-in slide-in-from-bottom
          ">
            {reportStatus === 'idle' && (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Report Outbreak</h3>
                  <button
                    onClick={() => setShowReportModal(false)}
                    className="text-gray-500 hover:text-gray-700 transition"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Outbreak ID</p>
                    <p className="font-mono font-bold text-gray-900">{outbreakId}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Clustered Patients</p>
                    <p className="text-2xl font-bold text-red-600">{clusterData.totalPatients}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">PHC Recipient</p>
                    <p className="font-semibold text-gray-900">Local PHC Surveillance Unit</p>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                    <p className="text-sm text-blue-900">
                      ℹ️ This report will be logged and sent to PHC authorities for epidemiological investigation and response.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleSubmitReport}
                  className="
                    w-full
                    bg-gradient-to-r from-orange-600 to-red-600
                    hover:from-orange-700 hover:to-red-700
                    text-white
                    font-bold
                    py-3
                    rounded-xl
                    transition
                    flex items-center justify-center gap-2
                  "
                >
                  <AlertCircle size={20} />
                  Submit Report to PHC
                </button>
              </>
            )}

            {reportStatus === 'submitted' && (
              <div className="text-center">
                <div className="animate-spin mb-4">
                  <Activity size={48} className="mx-auto text-blue-600" />
                </div>
                <p className="text-gray-900 font-semibold">Submitting report...</p>
              </div>
            )}

            {reportStatus === 'success' && (
              <>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-4">
                    <CheckCircle2 size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Outbreak Reported</h3>
                  <p className="text-gray-600">Successfully escalated to PHC surveillance unit</p>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                    <p className="text-xs text-emerald-700 font-semibold uppercase mb-1">Status</p>
                    <p className="font-bold text-emerald-700 flex items-center gap-2">
                      <CheckCircle2 size={18} />
                      SUCCESS
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Outbreak ID</p>
                    <p className="font-mono font-bold text-gray-900">{outbreakId}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Report Timestamp</p>
                    <p className="font-semibold text-gray-900">2026-04-26 18:45:12 UTC</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowReportModal(false)}
                  className="
                    w-full
                    bg-emerald-600
                    hover:bg-emerald-700
                    text-white
                    font-bold
                    py-3
                    rounded-xl
                    transition
                  "
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
