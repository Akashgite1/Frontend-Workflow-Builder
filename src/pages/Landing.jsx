import { Link } from "react-router-dom"
import PropTypes from "prop-types"


const Landing = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          WorkflowAI
        </h1>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-gray-600 hover:text-black transition-colors font-medium">
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2.5 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold">
              ✨ No-Code Automation Platform
            </div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Build Powerful Workflows{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Visually & Effortlessly
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Design, connect, and automate workflows using an intuitive
              node-based editor. No coding required.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/register"
                className="px-8 py-4 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-200 font-semibold text-lg"
              >
                Start Building Free
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all duration-200 font-semibold text-lg"
              >
                Watch Demo
              </Link>
            </div>
            <div className="flex items-center gap-8 pt-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No credit card</span>
              </div>
            </div>
          </div>

          {/* Demo Image with Animation */}
          <div className="relative animate-float">
            {/* Gradient Background Blur */}
            <div className="absolute -inset-4 bg-linear-to-r from-blue-400 to-purple-400 rounded-2xl opacity-20 blur-2xl animate-pulse-slow"></div>

            {/* Main Image Container */}
            <div className="relative bg-linear-to-br from-gray-50 to-white rounded-2xl p-2 shadow-2xl border border-gray-100">
              <div className="relative overflow-hidden rounded-xl bg-white shadow-inner">
                <img
                  src="/img/image.png"
                  alt="Workflow Builder Demo"
                  className="w-full h-auto rounded-lg transform hover:scale-105 transition-transform duration-500"
                />
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-lg shadow-lg animate-bounce-slow">
                  <span className="text-sm font-semibold text-green-600">✓ Live</span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-200 rounded-full opacity-20 blur-2xl animate-pulse"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-200 rounded-full opacity-20 blur-2xl animate-pulse delay-1000"></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Everything you need to automate</h3>
            <p className="text-xl text-gray-600">Powerful features for modern workflows</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Feature
              icon="🎨"
              title="Visual Workflow Builder"
              desc="Create workflows using draggable and connectable nodes with an intuitive interface."
            />
            <Feature
              icon="⚡"
              title="Multiple Node Types"
              desc="Trigger, Action, and Condition nodes for flexible and complex automation logic."
            />
            <Feature
              icon="🔒"
              title="Persistent & Secure"
              desc="Your workflows are saved automatically with enterprise-grade security."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h3 className="text-4xl font-bold mb-6">Ready to automate your workflow?</h3>
          <p className="text-xl mb-8 opacity-90">Join thousands of teams already using WorkflowAI</p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 font-semibold text-lg"
          >
            Get Started for Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-4">
            <h1 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              WorkflowAI
            </h1>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} WorkflowAI. All rights reserved.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .delay-1000 { animation-delay: 1s; }
      `}</style>
    </div>
  )
}

const Feature = ({ icon, title, desc }) => (
  <div className="group bg-gray-50 p-8 rounded-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-100 hover:border-blue-200">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="font-bold text-xl mb-3 group-hover:text-blue-600 transition-colors">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </div>
)

Feature.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired
}

export default Landing
