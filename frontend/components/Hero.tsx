import { ArrowRight, Activity, Zap, BarChart3 } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative py-24 px-6 gradient-primary text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            AI-Powered Patient Triage for Primary Healthcare
          </h1>

          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Intelligent intake forms, real-time risk assessment, doctor routing, and outbreak
            surveillance. Transform your PHC center with Healio's agent-driven platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary font-bold rounded-lg hover:bg-green-50 transition-colors"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>

            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 bg-green-700 text-white font-bold rounded-lg hover:bg-green-800 transition-colors border border-green-600"
            >
              Watch Demo
            </a>
          </div>

          {/* Feature Highlights */}
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex gap-3 items-start">
              <Activity className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-1">Smart Intake</h3>
                <p className="text-sm text-green-100">Rapid symptom & vital collection</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <Zap className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-1">Instant Triage</h3>
                <p className="text-sm text-green-100">Real-time risk scoring</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <BarChart3 className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-1">Surveillance</h3>
                <p className="text-sm text-green-100">Outbreak detection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
