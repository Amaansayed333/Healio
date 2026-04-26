'use client'

import { useState, useRef, useEffect } from 'react'
import { Mic, Upload, CheckCircle2, Volume2, Globe } from 'lucide-react'

interface PatientFormProps {
  onSubmit: (formData: PatientFormData) => void
}

export interface PatientFormData {
  name: string
  age: number
  gender: string
  phone: string
  symptoms: string
  temperature: number
  bloodPressure: string
  respiratoryRate: number
}

export default function PatientForm({ onSubmit }: PatientFormProps) {

  const [formData, setFormData] = useState<PatientFormData>({
    name:'',
    age:0,
    gender:'',
    phone:'',
    symptoms:'',
    temperature:0,
    bloodPressure:'',
    respiratoryRate:0
  })

  const [isLoading,setIsLoading] = useState(false)
  const [error,setError] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('English')
  const [extractedSymptoms, setExtractedSymptoms] = useState<string[]>([])
  const [showExtracted, setShowExtracted] = useState(false)
  const [waveformBars, setWaveformBars] = useState(Array(20).fill(0.3))
  const animationRef = useRef<number | null>(null)

  // Waveform animation effect
  useEffect(() => {
    if (isRecording) {
      const animate = () => {
        setWaveformBars(prev =>
          prev.map(() => Math.random() * 0.9 + 0.1)
        )
        animationRef.current = requestAnimationFrame(animate)
      }
      animationRef.current = requestAnimationFrame(animate)
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isRecording])

  const mockExtractedSymptoms = [
    "Fever",
    "Breathlessness",
    "Chest discomfort"
  ]

  const handleStartRecording = () => {
    setIsRecording(true)
    // Mock recording - in real implementation, use Web Audio API
    setTimeout(() => {
      setIsRecording(false)
      setExtractedSymptoms(mockExtractedSymptoms)
      setShowExtracted(true)
      // Simulate symptom extraction
      const symptomText = mockExtractedSymptoms.join(", ")
      setFormData(prev => ({
        ...prev,
        symptoms: symptomText
      }))
    }, 3000)
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {

    const {name,value} = e.target

    setFormData(prev=>({
      ...prev,
      [name]:
      name==="age" ||
      name==="temperature" ||
      name==="respiratoryRate"
      ? value==='' ? 0 : Number(value)
      : value
    }))
  }

  const validateForm=()=>{

    if(!formData.name.trim()){
      setError("Patient name required")
      return false
    }

    if(!formData.symptoms.trim()){
      setError("Symptoms required")
      return false
    }

    return true
  }

  const handleSubmit=(e:React.FormEvent)=>{
    e.preventDefault()

    if(!validateForm()) return

    setIsLoading(true)

    setTimeout(()=>{
      onSubmit(formData)
      setIsLoading(false)
    },1500)
  }


  return (

<div className="min-h-screen relative overflow-hidden">

{/* DIAGONAL SPLIT BACKGROUND */}
<div
className="absolute inset-0"
style={{
background:
'linear-gradient(135deg,#ddb9ec 50%, #ffffff 50%)'
}}
/>


{/* decorative blobs */}
<div className="absolute top-20 left-20 w-72 h-72 bg-emerald-200/40 rounded-full blur-3xl"></div>
<div className="absolute bottom-10 right-10 w-96 h-96 bg-green-100/50 rounded-full blur-3xl"></div>


<div className="relative z-10 max-w-6xl mx-auto px-6 py-16">

<div className="grid lg:grid-cols-2 gap-14 items-center">

{/* Left Hero Side */}
<div>
<p className="uppercase tracking-[4px] text-emerald-700 font-semibold mb-4">
AI TRIAGE SYSTEM
</p>

<h1 className="text-5xl font-bold leading-tight mb-6 text-gray-900">
Smart Patient Intake <br/>
for Modern Primary Care
</h1>

<p className="text-lg text-gray-600 mb-8 leading-relaxed">
Multimodal symptom intake, intelligent risk prioritization
and real-time patient routing powered by Healio.
</p>

<div className="grid grid-cols-2 gap-5">
<div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg">
<h3 className="font-bold text-emerald-700 text-2xl">
3 Agents
</h3>
<p className="text-sm text-gray-600">
Autonomous Triage Pipeline
</p>
</div>

<div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg">
<h3 className="font-bold text-emerald-700 text-2xl">
Real-Time
</h3>
<p className="text-sm text-gray-600">
Priority Queue Routing
</p>
</div>
</div>

</div>



{/* Form Card */}
<div>

<form
onSubmit={handleSubmit}
className="
bg-white/85
backdrop-blur-2xl
rounded-[30px]
shadow-2xl
p-10
space-y-8
border border-white/60
"
>

<h2 className="text-3xl font-bold text-gray-900">
Patient Intake
</h2>


{error && (
<div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl">
{error}
</div>
)}


{/* Personal */}
<div className="grid md:grid-cols-2 gap-4">

<input
name="name"
value={formData.name}
onChange={handleChange}
placeholder="Full Name"
className="border rounded-xl p-4"
/>

<input
type="number"
name="age"
value={formData.age || ''}
onChange={handleChange}
placeholder="Age"
className="border rounded-xl p-4"
/>

<select
name="gender"
value={formData.gender}
onChange={handleChange}
className="border rounded-xl p-4"
>
<option>Select Gender</option>
<option>Male</option>
<option>Female</option>
</select>

<input
name="phone"
value={formData.phone}
onChange={handleChange}
placeholder="+91 Phone"
className="border rounded-xl p-4"
/>

</div>


{/* VOICE INTAKE SECTION - PRIMARY */}
<div className="
  bg-gradient-to-br from-emerald-50/80 to-green-50/80
  backdrop-blur-2xl
  rounded-3xl
  border-2 border-emerald-200/60
  p-8
  shadow-xl
  relative overflow-hidden
">
  {/* Premium badge */}
  <div className="absolute top-4 right-4 flex items-center gap-2 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold">
    <Volume2 size={14} />
    Primary Intake
  </div>

  <div className="mb-6">
    <h3 className="text-2xl font-bold text-gray-900 mb-2">
      Primary Symptom Intake (Voice)
    </h3>
    <p className="text-emerald-700 font-medium">
      Speak symptoms in English, Kannada or Hindi
    </p>
  </div>

  {/* Language Selector */}
  <div className="mb-8">
    <label className="block text-sm font-semibold text-gray-700 mb-3">
      <Globe size={16} className="inline mr-2 text-emerald-600" />
      Select Language
    </label>
    <select
      value={selectedLanguage}
      onChange={(e) => setSelectedLanguage(e.target.value)}
      className="
        w-full
        border-2 border-emerald-200
        rounded-xl
        p-3
        font-semibold
        text-gray-800
        bg-white/60
        hover:bg-white/80
        focus:outline-none focus:border-emerald-500
        focus:ring-2 focus:ring-emerald-200
        transition
      "
    >
      <option>English</option>
      <option>Kannada</option>
      <option>Hindi</option>
    </select>
  </div>

  {/* Waveform & Recording Display */}
  {isRecording && (
    <div className="mb-8 p-6 bg-white/70 rounded-2xl">
      <div className="flex items-end justify-center gap-1 h-16">
        {waveformBars.map((height, idx) => (
          <div
            key={idx}
            className="
              w-1.5 bg-gradient-to-t from-emerald-500 to-green-400
              rounded-full
              transition-all duration-75
            "
            style={{
              height: `${Math.max(height * 60, 8)}px`,
              opacity: 0.7 + height * 0.3
            }}
          />
        ))}
      </div>
      <p className="text-center mt-4 text-emerald-700 font-semibold animate-pulse">
        Listening in {selectedLanguage}...
      </p>
    </div>
  )}

  {/* Start Recording Button */}
  <div className="mb-8">
    <button
      type="button"
      onClick={handleStartRecording}
      disabled={isRecording}
      className="
        w-full
        py-6
        px-8
        bg-gradient-to-r from-emerald-600 to-green-600
        hover:from-emerald-700 hover:to-green-700
        disabled:from-gray-400 disabled:to-gray-400
        text-white
        font-bold
        text-lg
        rounded-2xl
        transition
        shadow-lg
        flex items-center justify-center gap-3
        group
      "
    >
      <Mic
        size={24}
        className={isRecording ? 'animate-pulse' : 'group-hover:scale-110 transition'}
      />
      {isRecording ? 'Recording...' : 'Start Recording'}
    </button>
  </div>

  {/* Status Chips */}
  <div className="flex flex-wrap gap-3">
    <div className="
      inline-flex items-center gap-2
      bg-white/80
      border border-emerald-200
      rounded-full
      px-4 py-2
      text-sm font-semibold text-emerald-700
    ">
      <CheckCircle2 size={16} />
      Speech to Text
    </div>
    <div className="
      inline-flex items-center gap-2
      bg-white/80
      border border-emerald-200
      rounded-full
      px-4 py-2
      text-sm font-semibold text-emerald-700
    ">
      <Globe size={16} />
      Multilingual
    </div>
    <div className="
      inline-flex items-center gap-2
      bg-white/80
      border border-emerald-200
      rounded-full
      px-4 py-2
      text-sm font-semibold text-emerald-700
    ">
      <CheckCircle2 size={16} />
      AI Symptom Parsing
    </div>
  </div>
</div>

{/* EXTRACTED SYMPTOMS PREVIEW */}
{showExtracted && extractedSymptoms.length > 0 && (
  <div className="
    bg-gradient-to-r from-green-50 to-emerald-50
    border-l-4 border-emerald-600
    rounded-xl
    p-6
    shadow-md
    animate-in fade-in slide-in-from-top
  ">
    <h4 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">
      <CheckCircle2 size={20} className="text-emerald-600" />
      Extracted Symptoms
    </h4>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {extractedSymptoms.map((symptom, idx) => (
        <div
          key={idx}
          className="
            bg-white
            border border-emerald-200
            rounded-lg
            px-3 py-2
            text-sm font-semibold
            text-emerald-700
            flex items-center gap-2
          "
        >
          <CheckCircle2 size={14} />
          {symptom}
        </div>
      ))}
    </div>
  </div>
)}

{/* AGENTIC FLOW STEPS */}
<div className="grid md:grid-cols-3 gap-4">
  <div className="
    bg-gradient-to-br from-emerald-100/60 to-green-100/60
    border border-emerald-200/80
    rounded-xl
    p-4
    text-center
  ">
    <div className="
      inline-flex items-center justify-center
      w-10 h-10
      rounded-full
      bg-emerald-600
      text-white
      font-bold
      mb-3
    ">
      1
    </div>
    <h4 className="font-bold text-gray-900 text-sm">Voice Intake</h4>
    <p className="text-xs text-gray-600 mt-1">Symptom Collection</p>
  </div>

  <div className="
    bg-gradient-to-br from-emerald-100/60 to-green-100/60
    border border-emerald-200/80
    rounded-xl
    p-4
    text-center
  ">
    <div className="
      inline-flex items-center justify-center
      w-10 h-10
      rounded-full
      bg-emerald-600
      text-white
      font-bold
      mb-3
    ">
      2
    </div>
    <h4 className="font-bold text-gray-900 text-sm">AI Extraction</h4>
    <p className="text-xs text-gray-600 mt-1">Symptom Analysis</p>
  </div>

  <div className="
    bg-gradient-to-br from-emerald-100/60 to-green-100/60
    border border-emerald-200/80
    rounded-xl
    p-4
    text-center
  ">
    <div className="
      inline-flex items-center justify-center
      w-10 h-10
      rounded-full
      bg-emerald-600
      text-white
      font-bold
      mb-3
    ">
      3
    </div>
    <h4 className="font-bold text-gray-900 text-sm">Triage Routing</h4>
    <p className="text-xs text-gray-600 mt-1">Priority Assignment</p>
  </div>
</div>

{/* SECONDARY INPUT OPTIONS */}
<div>
  <h3 className="text-lg font-bold text-gray-900 mb-4">
    Alternative Input Methods
  </h3>
  <div className="grid md:grid-cols-2 gap-5">
    {/* Upload Medical Images */}
    <div className="
      border-2 border-dashed border-emerald-300
      rounded-2xl
      p-8
      text-center
      hover:border-emerald-500
      hover:bg-emerald-50/30
      transition
      bg-white/60
      backdrop-blur-sm
    ">
      <Upload className="mx-auto mb-4 text-emerald-600" size={32}/>
      <p className="font-bold text-gray-900">
        Upload Medical Images
      </p>
      <p className="text-sm text-gray-600 mt-1">
        Gemini Vision Intake
      </p>
      <p className="text-xs text-gray-500 mt-2">
        Prescriptions, rash images, wounds, scans
      </p>
    </div>

    {/* Text Backup Entry */}
    <div className="
      border-2 border-dashed border-gray-300
      rounded-2xl
      p-8
      text-center
      hover:border-gray-400
      hover:bg-gray-50/30
      transition
      bg-white/60
      backdrop-blur-sm
    ">
      <p className="text-sm font-semibold text-gray-600 mb-3">
        Backup Text Symptom Entry
      </p>
      <textarea
        name="symptoms"
        value={formData.symptoms}
        onChange={handleChange}
        rows={4}
        placeholder="Or describe symptoms in text..."
        className="
          w-full
          border rounded-xl
          p-3
          text-sm
          bg-white/80
          focus:outline-none
          focus:border-emerald-500
          focus:ring-2
          focus:ring-emerald-200
          transition
        "
      />
    </div>
  </div>
</div>

{/* VITALS SECTION */}
<div>
  <h3 className="text-lg font-bold text-gray-900 mb-4">
    Vital Signs
  </h3>
  <div className="grid md:grid-cols-3 gap-4">

<input
type="number"
name="temperature"
value={formData.temperature || ''}
onChange={handleChange}
placeholder="Temperature (°F)"
className="
  border border-gray-300 rounded-xl p-4
  focus:outline-none focus:border-emerald-500
  focus:ring-2 focus:ring-emerald-200
  transition
"
/>

<input
name="bloodPressure"
value={formData.bloodPressure}
onChange={handleChange}
placeholder="Blood Pressure (mmHg)"
className="
  border border-gray-300 rounded-xl p-4
  focus:outline-none focus:border-emerald-500
  focus:ring-2 focus:ring-emerald-200
  transition
"
/>

<input
type="number"
name="respiratoryRate"
value={formData.respiratoryRate || ''}
onChange={handleChange}
placeholder="Resp Rate (breaths/min)"
className="
  border border-gray-300 rounded-xl p-4
  focus:outline-none focus:border-emerald-500
  focus:ring-2 focus:ring-emerald-200
  transition
"
/>

  </div>
</div>


<button
type="submit"
disabled={isLoading}
className="
w-full
py-4
rounded-2xl
bg-emerald-600
hover:bg-emerald-700
text-white
font-bold
text-lg
shadow-lg
"
>
{isLoading
? "Agents Evaluating..."
: "Submit For Triage"}
</button>

<p className="text-center text-xs text-gray-500">
Encrypted & PHC compliant intake workflow
</p>

</form>

</div>

</div>
</div>

</div>

  )
}