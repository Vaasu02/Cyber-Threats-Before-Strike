import Link from 'next/link';
import { Shield, Lock, Eye, CheckCircle, BarChart3, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold tracking-tight">apni sec</span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
              <Link href="#" className="hover:text-primary transition">Home</Link>
              <Link href="#" className="hover:text-primary transition">Solutions</Link>
              <Link href="#" className="hover:text-primary transition">Services</Link>
              <Link href="#" className="hover:text-primary transition">Company</Link>
            </div>
            <div>
              <Link
                href="/login"
                className="bg-primary text-black px-5 py-2 rounded-md font-semibold hover:bg-cyan-400 transition"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Number Don't Lie <br />
            <span className="text-primary border-b-4 border-primary pb-2">Data speaks for itself</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Make informed decisions with our All in One Cyber Defence platform.
            Securing over 15k+ assets and mitigating 99.99% of threats.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/register" className="bg-primary text-black px-8 py-3 rounded-lg font-bold text-lg hover:bg-cyan-400 transition">
              Get Started
            </Link>
            <Link href="#how-it-works" className="border border-gray-700 px-8 py-3 rounded-lg font-bold text-lg hover:border-primary hover:text-primary transition">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-zinc-900/50 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-4xl font-bold text-white mb-2">849M+</h3>
            <p className="text-gray-400 text-sm">Lines Of Code Reviewed</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary mb-2">3Bn+</h3>
            <p className="text-gray-400 text-sm">Records Scraped</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary mb-2">200TB+</h3>
            <p className="text-gray-400 text-sm">Data Analysed</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-white mb-2">99.99%</h3>
            <p className="text-gray-400 text-sm">Threat Mitigation</p>
          </div>
        </div>
      </section>

      {/* How We Do It */}
      <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16">How <span className="text-primary border-b-2 border-primary">We Do It</span></h2>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Timeline Line (Hidden on Mobile) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/30 -z-10"></div>

          {[
            { title: 'Identify Critical Assets', desc: 'Primary Customer And Internet Facing Applications', icon: Eye },
            { title: 'Vulnerability Assessment', desc: 'Security Testing By Expertise Team Of Certified Hackers', icon: Lock },
            { title: 'Watcher Onboarding', desc: 'Asset Monitoring, SCM, Dark Eye Watcher For Overall Monitoring', icon: Globe },
          ].map((item, idx) => (
            <div key={idx} className="bg-black/80 p-6 border border-zinc-800 rounded-xl relative hover:border-primary transition duration-300 group">
              <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary transition">
                <item.icon className="w-6 h-6 text-primary group-hover:text-black transition" />
              </div>
              {/* Dot on Timeline */}
              <div className="hidden md:block absolute top-[calc(50%-6px)] -right-4 w-3 h-3 bg-primary rounded-full z-10 shadow-[0_0_10px_#00E5FF]"></div>

              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800 text-sm text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-zinc-800 rounded-full"></div>
            <span className="font-bold text-white">apni sec</span>
          </div>
          <p>© 2025 Apni Sec. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
