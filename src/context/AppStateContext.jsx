import { useEffect, useMemo, useState } from 'react'
import { TMUA_TOPICS, practiceQuestions as baseQuestions } from '../data/questions'
import { AppStateContext } from './appStateContextObject'

const DAY_MS = 24 * 60 * 60 * 1000

const defaultTopicStats = TMUA_TOPICS.reduce((acc, topic) => {
  acc[topic] = { attempts: 0, correct: 0, totalSeconds: 0 }
  return acc
}, {})

const normalizePath = (path) => {
  const knownPaths = ['/', '/practice', '/analytics', '/secret-admin']
  return knownPaths.includes(path) ? path : '/'
}

const getDailyQuestionIndex = (topic, poolLength) => {
  if (poolLength === 0) return -1
  const daySeed = Math.floor(Date.now() / DAY_MS)
  const topicSeed = [...topic].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return (daySeed + topicSeed) % poolLength
}

export function AppStateProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isPremium, setIsPremium] = useState(false)
  const [questionStatuses, setQuestionStatuses] = useState({})
  const [topicStats, setTopicStats] = useState(defaultTopicStats)
  const [dailyTopicUsage, setDailyTopicUsage] = useState({})
  const [practiceQuestions, setPracticeQuestions] = useState(baseQuestions)

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (nextPath) => {
    const normalized = normalizePath(nextPath)
    window.history.pushState({}, '', normalized)
    setPath(normalized)
  }

  const statusOf = (questionId) => questionStatuses[questionId] ?? 'Unsolved'

  const isTopicLocked = (topic) => {
    if (!isAuthenticated || isPremium) return false
    const usedAt = dailyTopicUsage[topic]
    return Boolean(usedAt && Date.now() - usedAt < DAY_MS)
  }

  const questionsByTopic = useMemo(() => {
    return TMUA_TOPICS.reduce((acc, topic) => {
      acc[topic] = practiceQuestions.filter((question) => question.topic === topic)
      return acc
    }, {})
  }, [practiceQuestions])

  const getDailyEasyQuestion = (topic) => {
    const easyQuestions = questionsByTopic[topic].filter(
      (question) => question.difficulty === 'Easy',
    )
    const index = getDailyQuestionIndex(topic, easyQuestions.length)
    return index >= 0 ? easyQuestions[index] : null
  }

  const setManualStatus = (questionId, status) => {
    setQuestionStatuses((current) => ({
      ...current,
      [questionId]: status,
    }))
  }

  const submitPracticeAnswer = ({ question, selectedOption, elapsedSeconds }) => {
    const isCorrect = selectedOption === question.correctAnswer

    setQuestionStatuses((current) => ({
      ...current,
      [question.id]: isCorrect ? 'Solved' : 'Attempted',
    }))

    setTopicStats((current) => {
      const topicCurrent = current[question.topic] ?? {
        attempts: 0,
        correct: 0,
        totalSeconds: 0,
      }

      return {
        ...current,
        [question.topic]: {
          attempts: topicCurrent.attempts + 1,
          correct: topicCurrent.correct + (isCorrect ? 1 : 0),
          totalSeconds: topicCurrent.totalSeconds + elapsedSeconds,
        },
      }
    })

    if (isAuthenticated && !isPremium && question.difficulty === 'Easy') {
      setDailyTopicUsage((current) => ({
        ...current,
        [question.topic]: Date.now(),
      }))
    }

    return isCorrect
  }

  const addPracticeQuestion = (question) => {
    setPracticeQuestions((current) => [
      ...current,
      {
        ...question,
        id: `q-admin-${current.length + 1}`,
      },
    ])
  }

  const value = {
    path,
    navigate,
    isAuthenticated,
    isPremium,
    setIsAuthenticated,
    setIsPremium,
    TMUA_TOPICS,
    practiceQuestions,
    questionsByTopic,
    statusOf,
    setManualStatus,
    topicStats,
    isTopicLocked,
    getDailyEasyQuestion,
    submitPracticeAnswer,
    addPracticeQuestion,
  }

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}
