'use client'

import { useState, useEffect } from 'react'
import QueueBoard from '@/components/QueueBoard'
import ClusterAlert from '@/components/ClusterAlert'
import { AlertTriangle, TrendingUp } from 'lucide-react'

interface Patient {
  id: string
  name: string
  age: number
  priority: 'red' | 'yellow' | 'green'
  riskScore: number
  symptoms: string
  assignedDoctor: string
  intakeTime: string
  estimatedWait: number
}

export default function DashboardPage() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [alerts, setAlerts] = useState<string[]>([])

  useEffect(() => {
    // Mock patient queue data
    const mockPatients: Patient[] = [
      {
        id: 'PAT-2626-0451',
        name: 'Rajesh Kumar',
        age: 45,
        priority: 'red',
        riskScore: 89,
        symptoms: 'Severe chest pain, difficulty breathing',
        assignedDoctor: 'Dr. Rahul Verma',
        intakeTime: '09:15 AM',
        estimatedWait: 2,
      },
      {
        id: 'PAT-2626-0450',
        name: 'Priya Sharma',
        age: 32,
        priority: 'yellow',
        riskScore: 72,
        symptoms: 'Moderate fever, cough',
        assignedDoctor: 'Dr. Priya Sharma',
        intakeTime: '09:22 AM',
        estimatedWait: 8,
      },
      {
        id: 'PAT-2626-0449',
        name: 'Amit Patel',
        age: 28,
        priority: 'yellow',
        riskScore: 65,
        symptoms: 'Headache, body aches',
        assignedDoctor: 'Dr. Meera Gupta',
        intakeTime: '09:30 AM',
        estimatedWait: 15,
      },
      {
        id: 'PAT-2626-0448',
        name: 'Neha Singh',
        age: 55,
        priority: 'green',
        riskScore: 42,
        symptoms: 'Mild congestion',
        assignedDoctor: 'Dr. Rahul Verma',
        intakeTime: '09:35 AM',
        estimatedWait: 22,
      },
      {
        id: 'PAT-2626-0447',
        name: 'Vikram Desai',
        age: 38,
        priority: 'green',
        riskScore: 38,
        symptoms: 'Routine checkup',
        assignedDoctor: 'Dr. Priya Sharma',
        intakeTime: '09:42 AM',
        estimatedWait: 30,
      },
    ]

    setPatients(mockPatients)

    // Mock alerts
    setAlerts([
      'Ward-3: 5 cases with respiratory symptoms detected - Potential viral cluster',
      'Dr. Rahul Verma: 3 high-priority patients currently in queue',
    ])
  }, [])

  const stats = {
    totalPatients: patients.length,
    urgentCount: patients.filter(p => p.priority === 'red').length,
    moderateCount: patients.filter(p => p.priority === 'yellow').length,
  }

  return (
    <main className="min-h-screen py-12 px-6 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Doctor Dashboard</h1>
          <p className="text-gray-600">Real-time patient queue and clinical intelligence</p>
        </div>

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div className="mb-8 space-y-4">
            {alerts.map((alert, idx) => (
              <ClusterAlert key={idx} message={alert} />
            ))}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-card p-6 border-l-4 border-primary">
            <p className="text-gray-600 text-sm font-medium">Total Patients</p>
            <p className="text-3xl font-bold text-gray-900">{stats.totalPatients}</p>
            <p className="text-xs text-gray-500 mt-2">Active in queue today</p>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6 border-l-4 border-priority-red">
            <p className="text-gray-600 text-sm font-medium">Urgent (Red)</p>
            <p className="text-3xl font-bold text-priority-red">{stats.urgentCount}</p>
            <p className="text-xs text-gray-500 mt-2">Requires immediate attention</p>
          </div>

          <div className="bg-white rounded-lg shadow-card p-6 border-l-4 border-priority-yellow">
            <p className="text-gray-600 text-sm font-medium">Moderate (Yellow)</p>
            <p className="text-3xl font-bold text-priority-yellow">{stats.moderateCount}</p>
            <p className="text-xs text-gray-500 mt-2">Priority follow-up needed</p>
          </div>
        </div>

        {/* Queue Board */}
        <QueueBoard patients={patients} />

        {/* Footer Info */}
        <div className="mt-8 bg-white rounded-lg shadow-card p-6">
          <div className="flex gap-4 items-start">
            <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Queue Insights</h3>
              <p className="text-gray-600 text-sm">
                Average wait time: <strong>12 mins</strong> | System efficiency: <strong>94%</strong> |
                Next available doctor: <strong>Dr. Meera Gupta (3 mins)</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
