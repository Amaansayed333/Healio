import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface PatientIntake {
  name: string
  age: number
  gender: string
  phone: string
  symptoms: string
  temperature: number
  bloodPressure: string
  respiratoryRate: number
}

export interface TriageResult {
  patientId: string
  riskScore: number
  priority: 'red' | 'yellow' | 'green'
  doctorAssignment: string
  summary: string
  recommendations: string[]
  outbreak: boolean
  clusterAlert?: string
}

export interface QueueItem {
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

export interface Alert {
  id: string
  type: 'outbreak' | 'urgent' | 'info'
  message: string
  timestamp: string
}

/**
 * Submit patient intake and get triage analysis
 */
export async function submitPatientIntake(data: PatientIntake): Promise<TriageResult> {
  const response = await api.post<TriageResult>('/triage/analyze', data)
  return response.data
}

/**
 * Fetch doctor queue
 */
export async function fetchQueue(): Promise<QueueItem[]> {
  const response = await api.get<QueueItem[]>('/queue/patients')
  return response.data
}

/**
 * Fetch system alerts
 */
export async function fetchAlerts(): Promise<Alert[]> {
  const response = await api.get<Alert[]>('/alerts')
  return response.data
}

/**
 * Update patient status
 */
export async function updatePatientStatus(patientId: string, status: string): Promise<void> {
  await api.patch(`/queue/patients/${patientId}/status`, { status })
}

export default api
