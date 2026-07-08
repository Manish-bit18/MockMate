import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiChevronLeft,
  HiChevronRight,
  HiStop,
  HiPlay,
  HiCamera,
  HiMicrophone,
} from 'react-icons/hi'
import { useInterview } from '../hooks/useInterview'
import Timer from '../components/Timer'
import SpeechIndicator from '../components/SpeechIndicator'
import Loader from '../components/Loader'
import Modal from '../components/Modal'

export default function InterviewRoom() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentInterview, loading, fetchInterviewById, submitInterview } = useInterview()
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [showFinishModal, setShowFinishModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)

  const questions = currentInterview?.questions || []
  const currentQuestion = questions[currentIndex]
  const totalQuestions = questions.length

  useEffect(() => {
    if (id) {
      fetchInterviewById(id)
    }
  }, [id, fetchInterviewById])

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setCameraActive(true)
    } catch {
      // Camera access denied or not available
      setCameraActive(false)
    }
  }, [])

  function handleNext() {
    if (currentIndex < totalQuestions - 1) {
      saveCurrentAnswer()
      setCurrentIndex(currentIndex + 1)
      setCurrentAnswer(answers[currentIndex + 1] || '')
    }
  }

  function handlePrevious() {
    if (currentIndex > 0) {
      saveCurrentAnswer()
      setCurrentIndex(currentIndex - 1)
      setCurrentAnswer(answers[currentIndex - 1] || '')
    }
  }

  function saveCurrentAnswer() {
    if (currentAnswer.trim()) {
      setAnswers((prev) => ({ ...prev, [currentIndex]: currentAnswer.trim() }))
    }
  }

  function toggleListening() {
    if (isListening) {
      setIsListening(false)
    } else {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        const recognition = new SpeechRecognition()
        recognition.continuous = true
        recognition.interimResults = true

        recognition.onresult = (event) => {
          let transcript = ''
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript
          }
          setCurrentAnswer((prev) => prev + ' ' + transcript)
        }

        recognition.onend = () => setIsListening(false)
        recognition.start()
        setIsListening(true)
      } else {
        alert('Speech recognition is not supported in your browser.')
      }
    }
  }

  async function handleFinish() {
    saveCurrentAnswer()
    setShowFinishModal(false)
    setSubmitting(true)

    const result = await submitInterview(id, {
      answers: Object.entries(answers).map(([qIndex, answer]) => ({
        questionIndex: parseInt(qIndex),
        question: questions[parseInt(qIndex)]?.question || '',
        answer,
      })),
    })

    if (result.success) {
      navigate(`/report/${id}`)
    } else {
      navigate(`/report/${id}`)
    }
  }

  function handleTimeUp() {
    setShowFinishModal(true)
  }

  if (loading) {
    return <Loader text="Loading interview..." />
  }

  if (!currentInterview) {
    return (
      <div className="text-center py-20">
        <p className="text-dark-400">Interview not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">
            {currentInterview.role || 'Interview'} Practice
          </h1>
          <p className="text-sm text-dark-400">
            Question {currentIndex + 1} of {totalQuestions}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Timer
            duration={currentInterview.duration || 1800}
            isRunning={!submitting}
            onTimeUp={handleTimeUp}
          />
          <button
            onClick={() => setShowFinishModal(true)}
            className="btn-danger text-sm py-2 px-4"
          >
            Finish
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Question */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card p-6"
          >
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xs font-medium text-dark-400 uppercase tracking-wider">
                Question {currentIndex + 1}
              </span>
              {currentQuestion?.topic && (
                <>
                  <span className="text-dark-600">/</span>
                  <span className="text-xs font-medium text-primary-400">
                    {currentQuestion.topic}
                  </span>
                </>
              )}
            </div>
            <p className="text-lg text-white leading-relaxed">
              {currentQuestion?.question || 'Loading question...'}
            </p>
          </motion.div>

          {/* Answer */}
          <div className="card p-6">
            <label className="block text-sm font-medium text-dark-200 mb-3">
              Your Answer
            </label>
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={8}
              className="input-field resize-none"
            />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <HiChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-2">
              {questions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    saveCurrentAnswer()
                    setCurrentIndex(idx)
                    setCurrentAnswer(answers[idx] || '')
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                    idx === currentIndex
                      ? 'bg-primary-500 w-6'
                      : answers[idx]
                      ? 'bg-green-500'
                      : 'bg-dark-600'
                  }`}
                />
              ))}
            </div>

            {currentIndex < totalQuestions - 1 ? (
              <button
                onClick={handleNext}
                className="btn-primary flex items-center space-x-2"
              >
                <span>Next</span>
                <HiChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setShowFinishModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <HiStop className="w-4 h-4" />
                <span>Finish</span>
              </button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Camera Preview */}
          <div className="card p-4">
            <div className="flex items-center space-x-2 mb-3">
              <HiCamera className="w-4 h-4 text-dark-400" />
              <span className="text-sm text-dark-300">Camera Preview</span>
            </div>
            <div className="aspect-video bg-dark-900 rounded-xl overflow-hidden relative">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              {!cameraActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <HiCamera className="w-8 h-8 text-dark-600 mb-2" />
                  <p className="text-xs text-dark-500">Camera not active</p>
                  <button
                    onClick={startCamera}
                    className="mt-2 text-xs text-primary-400 hover:text-primary-300"
                  >
                    Enable Camera
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Speech Input */}
          <div className="card p-4">
            <SpeechIndicator
              isListening={isListening}
              transcript={isListening ? currentAnswer.slice(-100) : ''}
            />
            <button
              onClick={toggleListening}
              className={`w-full mt-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                isListening
                  ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                  : 'bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20'
              }`}
            >
              {isListening ? (
                <>
                  <HiStop className="w-4 h-4" />
                  <span>Stop Recording</span>
                </>
              ) : (
                <>
                  <HiMicrophone className="w-4 h-4" />
                  <span>Start Recording</span>
                </>
              )}
            </button>
          </div>

          {/* Progress */}
          <div className="card p-4">
            <p className="text-sm text-dark-300 mb-3">Progress</p>
            <div className="w-full bg-dark-700 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((Object.keys(answers).length) / totalQuestions) * 100}%`,
                }}
              />
            </div>
            <p className="text-xs text-dark-400 mt-2">
              {Object.keys(answers).length} of {totalQuestions} answered
            </p>
          </div>
        </div>
      </div>

      {/* Finish Modal */}
      <Modal
        isOpen={showFinishModal}
        onClose={() => setShowFinishModal(false)}
        title="Finish Interview?"
      >
        <p className="text-dark-300 text-sm mb-6">
          Are you sure you want to finish this interview? You have answered{' '}
          {Object.keys(answers).length} of {totalQuestions} questions.
        </p>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowFinishModal(false)}
            className="btn-secondary flex-1"
          >
            Continue
          </button>
          <button
            onClick={handleFinish}
            disabled={submitting}
            className="btn-primary flex-1"
          >
            {submitting ? <Loader size="sm" text="" /> : 'Finish & Submit'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
