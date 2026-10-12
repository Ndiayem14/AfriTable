import { useCallback, useEffect, useRef, useState } from 'react'
import { getAllRecipes, getCountries } from '../services/dataService'
import { buildQuestion } from '../lib/logic'
import { fetchCountryFact } from '../services/quizApi'

export const ROUND_LENGTH = 10

export function useQuiz() {
  const [question, setQuestion] = useState(() => buildQuestion(getAllRecipes(), getCountries()))
  const [round, setRound] = useState(1)
  const [score, setScore] = useState(0)
  const [selectedId, setSelectedId] = useState(null) // null = not answered yet
  const [fact, setFact] = useState(null)
  const [finished, setFinished] = useState(false)
  const factRequest = useRef(0)

  const answered = selectedId !== null
  const correct = answered && selectedId === question?.correctId

  const answer = useCallback(
    (countryId) => {
      if (!question || answered) return
      setSelectedId(countryId)
      if (countryId === question.correctId) setScore((s) => s + 1)
      // Optional extra info from the outside service. Failure is silently ignored.
      const id = ++factRequest.current
      const countryName = question.choices.find((c) => c.id === question.correctId)?.name
      fetchCountryFact(countryName).then((f) => {
        if (factRequest.current === id) setFact(f)
      })
    },
    [question, answered]
  )

  const nextQuestion = useCallback(() => {
    factRequest.current++
    setFact(null)
    setSelectedId(null)
    if (round >= ROUND_LENGTH) {
      setFinished(true)
      return
    }
    setRound((r) => r + 1)
    setQuestion(buildQuestion(getAllRecipes(), getCountries()))
  }, [round])

  const restart = useCallback(() => {
    factRequest.current++
    setFact(null)
    setSelectedId(null)
    setScore(0)
    setRound(1)
    setFinished(false)
    setQuestion(buildQuestion(getAllRecipes(), getCountries()))
  }, [])

  useEffect(() => () => { factRequest.current++ }, [])

  return { question, round, score, selectedId, answered, correct, fact, finished, answer, nextQuestion, restart }
}
