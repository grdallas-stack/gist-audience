import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import { questions } from '../questions'

function Intake({ session }) {
  const [answers, setAnswers] = useState(Array(questions.length).fill(''))
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const updateAnswer = (value) => {
    const next = [...answers]
    next[step] = value
    setAnswers(next)
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
  }

  const handleNext = () => {
    if (step < questions.length - 1) setStep(step + 1)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    setError(null)

    const { error } = await supabase.from('responses').insert({
      user_id: session.user.id,
      user_email: session.user.email,
      q1: answers[0], q2: answers[1], q3: answers[2], q4: answers[3],
      q5: answers[4], q6: answers[5], q7: answers[6], q8: answers[7],
    })

    if (error) {
      setError(error.message)
      setSubmitting(false)
    } else {
      navigate('/confirmation')
    }
  }

  const isLast = step === questions.length - 1

  return (
    <div className="container">
      <p className="step-indicator">Question {step + 1} of {questions.length}</p>
      <h2>{questions[step]}</h2>
      <textarea
        value={answers[step]}
        onChange={(e) => updateAnswer(e.target.value)}
        autoFocus
        key={step}
      />
      {error && <p className="error">{error}</p>}
      <div className="button-row">
        {step > 0 && (
          <button className="secondary" onClick={handleBack}>Back</button>
        )}
        {isLast ? (
          <button onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit'}
          </button>
        ) : (
          <button onClick={handleNext}>Next</button>
        )}
      </div>
    </div>
  )
}

export default Intake
