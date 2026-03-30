import { useState } from 'react'
import LandingPage from '@/pages/LandingPage'
import WizardPage from '@/pages/ChatWizardPage'
import LoadingPage from '@/pages/LoadingPage'
import ResultsPage from '@/pages/ResultsPage'
import SettingsModal from '@/components/SettingsModal'
import { analyzeCareer } from '@/lib/api-client'
import type { AppView, UserProfile, AnalysisResult } from '@/types'

function App() {
  const [view, setView] = useState<AppView>('landing')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loadingStage, setLoadingStage] = useState('')
  const [loadingPercent, setLoadingPercent] = useState(0)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleStart = () => {
    setView('wizard')
  }

  const handleOpenSettings = () => {
    setSettingsOpen(true)
  }

  const handleWizardComplete = async (userProfile: UserProfile) => {
    setProfile(userProfile)
    setResult(null)
    setError(null)
    setView('results') // show loading state
    setLoadingStage('')
    setLoadingPercent(0)

    try {
      const analysisResult = await analyzeCareer(userProfile, (stage, percent) => {
        setLoadingStage(stage)
        setLoadingPercent(percent)
      })
      setResult(analysisResult)
    } catch (err: any) {
      setError(err.message || '分析失败')
      setView('wizard')
    }
  }

  const handleRestart = () => {
    setProfile(null)
    setResult(null)
    setError(null)
    setView('wizard')
  }

  const handleBackToLanding = () => {
    setView('landing')
    setError(null)
  }

  return (
    <>
      {/* Settings Modal — available on all pages */}
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* Loading state */}
      {view === 'results' && !result && (
        <LoadingPage stage={loadingStage} percent={loadingPercent} />
      )}

      {/* Results state */}
      {view === 'results' && result && profile && (
        <ResultsPage
          result={result}
          profile={profile}
          onRestart={handleRestart}
          onBack={handleBackToLanding}
        />
      )}

      {/* Wizard state */}
      {view === 'wizard' && (
        <WizardPage
          onComplete={handleWizardComplete}
          onBack={handleBackToLanding}
          onOpenSettings={handleOpenSettings}
          error={error}
        />
      )}

      {/* Default: Landing */}
      {view === 'landing' && (
        <LandingPage onStart={handleStart} onOpenSettings={handleOpenSettings} />
      )}
    </>
  )
}

export default App