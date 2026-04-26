import {
ArrowRight,
Activity,
Zap,
BarChart3
} from "lucide-react";

export default function Hero() {
return (
<section className="relative min-h-screen overflow-hidden flex items-center">

{/* 60 / 40 straight split background */}
<div className="absolute inset-0 flex">
<div className="w-[65%] bg-emerald-600"></div>
<div className="w-[35%] bg-white"></div>
</div>


{/* Green side soft glow */}
<div className="absolute top-12 left-16 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

<div className="absolute bottom-8 left-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>


{/* Floating cubes on right white side */}
<div className="
absolute
right-[12%]
top-24
w-24 h-24
bg-emerald-600
rotate-12
rounded-2xl
shadow-2xl
"></div>

<div className="
absolute
right-[28%]
top-44
w-14 h-14
bg-emerald-500
-rotate-12
rounded-xl
shadow-xl
"></div>

<div className="
absolute
right-[10%]
top-[48%]
w-32 h-32
bg-emerald-700
rotate-6
rounded-3xl
shadow-2xl
"></div>

<div className="
absolute
right-[26%]
bottom-28
w-20 h-20
bg-emerald-500
rotate-45
rounded-2xl
shadow-xl
"></div>

<div className="
absolute
right-[8%]
bottom-16
w-10 h-10
bg-emerald-700
rounded-lg
rotate-12
"></div>


{/* subtle connector lines */}
<div className="absolute right-[18%] top-56 h-40 border-l border-emerald-200/60"></div>
<div className="absolute right-[22%] bottom-36 w-28 border-t border-emerald-200/60"></div>



<div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

<div className="max-w-3xl">

<p className="uppercase tracking-[4px] text-green-100 font-semibold mb-5">
AI Driven Primary Care Intelligence
</p>


<h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-white">
AI-Powered Patient Triage
<br/>
for Primary Healthcare
</h1>


<p className="text-xl text-green-100 mb-10 leading-relaxed max-w-2xl">
Intelligent intake forms, real-time risk assessment,
doctor routing and outbreak surveillance powered by
Healio’s multi-agent platform.
</p>



<div className="flex flex-col sm:flex-row gap-5 mb-16">

<a
href="#"
className="
inline-flex items-center justify-center
px-8 py-4
bg-white
text-emerald-700
font-bold
rounded-2xl
shadow-xl
hover:scale-105
transition
"
>
Start Free Trial
<ArrowRight className="ml-2 w-5 h-5"/>
</a>


<a
href="#"
className="
inline-flex items-center justify-center
px-8 py-4
bg-emerald-800/80
text-white
font-bold
rounded-2xl
border border-emerald-500
hover:bg-emerald-700
transition
"
>
Watch Demo
</a>

</div>



{/* Feature cards */}
<div className="grid sm:grid-cols-3 gap-6">

<div className="
bg-white/10
backdrop-blur-xl
rounded-3xl
p-6
border border-white/20
shadow-xl
">
<Activity className="w-8 h-8 mb-4"/>
<h3 className="font-bold text-xl mb-2">
Smart Intake
</h3>
<p className="text-green-100 text-sm">
Rapid symptom & vital collection
</p>
</div>



<div className="
bg-white/10
backdrop-blur-xl
rounded-3xl
p-6
border border-white/20
shadow-xl
">
<Zap className="w-8 h-8 mb-4"/>
<h3 className="font-bold text-xl mb-2">
Instant Triage
</h3>
<p className="text-green-100 text-sm">
Real-time risk scoring
</p>
</div>



<div className="
bg-white/10
backdrop-blur-xl
rounded-3xl
p-6
border border-white/20
shadow-xl
">
<BarChart3 className="w-8 h-8 mb-4"/>
<h3 className="font-bold text-xl mb-2">
Surveillance
</h3>
<p className="text-green-100 text-sm">
Outbreak detection
</p>
</div>

</div>

</div>
</div>

</section>
)
}