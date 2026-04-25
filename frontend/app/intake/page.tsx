'use client'

import { useState } from 'react'
import { Mic, Upload } from 'lucide-react'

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


<textarea
name="symptoms"
value={formData.symptoms}
onChange={handleChange}
rows={4}
placeholder="Describe symptoms..."
className="border rounded-xl p-4 w-full"
/>


<div className="grid md:grid-cols-3 gap-4">

<input
type="number"
name="temperature"
value={formData.temperature || ''}
onChange={handleChange}
placeholder="Temperature"
className="border rounded-xl p-4"
/>

<input
name="bloodPressure"
value={formData.bloodPressure}
onChange={handleChange}
placeholder="Blood Pressure"
className="border rounded-xl p-4"
/>

<input
type="number"
name="respiratoryRate"
value={formData.respiratoryRate || ''}
onChange={handleChange}
placeholder="Resp Rate"
className="border rounded-xl p-4"
/>

</div>


{/* Upload cards */}
<div className="grid md:grid-cols-2 gap-5">

<div className="
border-2 border-dashed rounded-2xl p-8 text-center
hover:border-emerald-500 transition
">
<Upload className="mx-auto mb-4 text-emerald-600"/>
<p className="font-semibold">
Upload Medical Images
</p>
<p className="text-sm text-gray-500">
Gemini Vision Intake
</p>
</div>


<div className="
border-2 border-dashed rounded-2xl p-8 text-center
hover:border-emerald-500 transition
">
<Mic className="mx-auto mb-4 text-emerald-600"/>
<p className="font-semibold">
Voice Intake
</p>
<p className="text-sm text-gray-500">
Kannada / Hindi Support
</p>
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