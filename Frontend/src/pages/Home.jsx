import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiSparkles,
  HiMicrophone,
  HiChartBar,
  HiShieldCheck,
  HiArrowRight,
  HiStar,
  HiUserGroup,
  HiLightBulb,
} from 'react-icons/hi'
import Footer from '../components/Footer'
import { useAuth } from '../hooks/useAuth'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, staggerChildren: 0.1 },
}

export default function Home() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-dark-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-purple-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold gradient-text">MockMate</span>
            </Link>
            <div className="flex items-center space-x-3">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary text-sm py-2 px-4">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary text-sm py-2 px-4">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary text-sm py-2 px-4">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-purple-500/5 to-pink-500/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full mb-6"
            >
              <HiSparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-300">AI-Powered Interview Preparation</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Master Your Next{' '}
              <span className="gradient-text">Technical Interview</span>
            </h1>

            <p className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-10">
              Practice with AI-generated interview questions, get real-time feedback,
              and improve your skills with MockMate - your personal interview coach.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to={isAuthenticated ? '/generate' : '/register'}
                className="btn-primary text-lg py-3 px-8 group"
              >
                Start Practicing
                <HiArrowRight className="w-5 h-5 inline ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to={isAuthenticated ? '/dashboard' : '/login'}
                className="btn-secondary text-lg py-3 px-8"
              >
                {isAuthenticated ? 'Dashboard' : 'Sign In'}
              </Link>
            </div>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          >
            {[
              { label: 'Practice Interviews', value: '10K+' },
              { label: 'Active Users', value: '5K+' },
              { label: 'Questions Generated', value: '50K+' },
              { label: 'Success Rate', value: '95%' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-dark-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto">
              Comprehensive tools and features designed to help you ace your interviews.
            </p>
          </motion.div>

          <motion.div {...stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: HiSparkles,
                title: 'AI-Generated Questions',
                description: 'Smart questions tailored to your role, experience, and tech stack.',
              },
              {
                icon: HiMicrophone,
                title: 'Speech Recognition',
                description: 'Practice with voice input and get real-time speech transcription.',
              },
              {
                icon: HiChartBar,
                title: 'Detailed Analytics',
                description: 'Comprehensive performance reports with strengths and weaknesses.',
              },
              {
                icon: HiShieldCheck,
                title: 'Expert Feedback',
                description: 'AI-powered evaluation of your answers with suggestions.',
              },
              {
                icon: HiLightBulb,
                title: 'Practice Questions',
                description: 'Access a vast library of curated interview questions.',
              },
              {
                icon: HiUserGroup,
                title: 'Track Progress',
                description: 'Monitor your improvement over time with detailed statistics.',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                className="card p-6 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-dark-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto">
              Get started in three simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Set Your Preferences',
                description: 'Choose your role, experience level, tech stack, and interview type.',
              },
              {
                step: '02',
                title: 'Start the Interview',
                description: 'Answer AI-generated questions with voice or text input.',
              },
              {
                step: '03',
                title: 'Get Feedback',
                description: 'Receive detailed reports with scores, strengths, and areas to improve.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-dark-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What Our Users Say
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto">
              Join thousands of students and professionals who improved their interview skills.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Sarah K.',
                role: 'Frontend Developer',
                text: 'MockMate helped me prepare for my Google interview. The AI feedback was incredibly accurate and helpful.',
              },
              {
                name: 'Rahul M.',
                role: 'CS Graduate',
                text: 'The practice questions and mock interviews gave me the confidence I needed. Landed my dream job!',
              },
              {
                name: 'Priya S.',
                role: 'Full Stack Developer',
                text: 'Best interview prep platform. The detailed reports helped me identify and fix my weak areas.',
              },
            ].map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="card p-6"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <HiStar key={idx} className="w-4 h-4 text-yellow-400" />
                  ))}
                </div>
                <p className="text-dark-300 text-sm mb-4 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-500/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary-400">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{testimonial.name}</p>
                    <p className="text-xs text-dark-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto card p-12 text-center bg-gradient-to-br from-primary-500/10 via-purple-500/10 to-pink-500/10 border-primary-500/20"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Ace Your Interview?
          </h2>
          <p className="text-dark-300 mb-8 max-w-xl mx-auto">
            Join MockMate today and start practicing with AI-powered mock interviews.
            Your dream job is just one interview away.
          </p>
          <Link
            to={isAuthenticated ? '/generate' : '/register'}
            className="btn-primary text-lg py-3 px-10 inline-flex items-center space-x-2 group"
          >
            <span>Get Started Free</span>
            <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
