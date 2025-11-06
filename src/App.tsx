import React, { useState } from 'react'
import { Sparkles, Loader2, CheckCircle2, AlertCircle, Info, Coffee } from 'lucide-react'
import GeometricShapes from './components/GeometricShapes'
import ResultsTable from './components/ResultsTable'
import ActionSteps from './components/ActionSteps'
import ContentGuidance from './components/ContentGuidance'

interface IntentItem {
  keyword: string
  intent: string
  recommended_format: string
  notes: string
}

interface ApiResponse {
  output: {
    status: string
    items: IntentItem[]
  }
}

function App() {
  const [keywords, setKeywords] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<IntentItem[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!keywords.trim()) {
      setError('Please enter at least one keyword')
      return
    }

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch('https://n8n.srv894736.hstgr.cloud/webhook/search_intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          keywords: keywords
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: ApiResponse = await response.json()

      if (data.output && data.output.status === 'success' && data.output.items) {
        setResults(data.output.items)
      } else {
        throw new Error('Unexpected response format')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze keywords. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFE5E5] via-[#E8DAFF] to-[#D4F4DD] relative overflow-hidden">
      <GeometricShapes />
      
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4 relative">
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#FF6F61] rounded-full opacity-60"></div>
            <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-[#88B04B] rotate-45"></div>
            <Sparkles className="w-16 h-16 md:w-20 md:h-20 text-[#6B5B95] relative z-10" strokeWidth={2.5} />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-[#6B5B95] mb-4 text-shadow-pop" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            Keyword-to-Content Planner
          </h1>
          
          <div className="inline-block bg-[#FF6F61] text-white px-6 py-3 transform -rotate-1 box-shadow-memphis-sm mb-6">
            <p className="text-lg md:text-xl font-bold" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              Not sure what to create? Start with your keywords.
            </p>
          </div>

          {/* Introduction Paragraph */}
          <div className="max-w-3xl mx-auto mt-6">
            <div className="bg-white p-6 rounded-2xl border-4 border-[#88B04B] box-shadow-memphis-sm transform rotate-1">
              <div className="transform -rotate-1 flex items-start gap-4">
                <Info className="w-8 h-8 text-[#6B5B95] flex-shrink-0 mt-1" strokeWidth={2.5} />
                <div className="text-left">
                  <h2 className="text-2xl font-black text-[#6B5B95] mb-3" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    What Does This Tool Do?
                  </h2>
                  <p className="text-[#6B5B95] font-semibold text-lg leading-relaxed">
                    This wizard analyzes your keywords and tells you exactly what type of content to create! 
                    Whether it's a blog post, comparison page, or landing page — we'll identify the search intent 
                    behind each keyword and recommend the best format. Plus, you'll get actionable tips on word count, 
                    structure, and how to optimize your content for maximum impact. 🚀
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white p-6 md:p-8 rounded-3xl transform rotate-1 box-shadow-memphis border-4 border-[#6B5B95]">
            <div className="transform -rotate-1">
              <label className="block text-2xl font-bold text-[#6B5B95] mb-4" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Your Keywords
              </label>
              
              <textarea
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="keyword research tools&#10;arcade cashless system&#10;family entertainment center software&#10;what is keyword clustering&#10;best pos system for arcades"
                className="w-full h-48 md:h-64 p-4 border-4 border-[#88B04B] rounded-2xl text-lg focus:outline-none focus:border-[#FF6F61] transition-colors resize-none font-semibold"
                style={{ fontFamily: "'Baloo 2', cursive" }}
              />

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full mt-6 bg-[#88B04B] hover:bg-[#7A9E42] text-white font-black text-xl md:text-2xl py-4 px-8 rounded-full transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed border-4 border-[#6B5B95] box-shadow-memphis-sm flex items-center justify-center gap-3"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Analyzing Magic...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6" />
                    Analyze Intent
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-[#FF6F61] text-white p-6 rounded-2xl border-4 border-[#6B5B95] box-shadow-memphis-sm flex items-start gap-4">
              <AlertCircle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>Oops!</h3>
                <p className="font-semibold">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {results && results.length > 0 && (
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-3 bg-[#88B04B] text-white px-6 py-3 rounded-full border-4 border-[#6B5B95] box-shadow-memphis-sm">
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-black text-xl" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  Analysis Complete!
                </span>
              </div>
            </div>

            <ResultsTable items={results} />
            <ContentGuidance items={results} />
            <ActionSteps items={results} />
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center pb-8 space-y-4">
          <div className="inline-block bg-white px-8 py-4 rounded-full border-4 border-[#6B5B95] box-shadow-memphis-sm transform -rotate-1">
            <p className="text-lg font-bold text-[#6B5B95]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              Built with ❤️ by Cindy and{' '}
              <a 
                href="https://www.chatandbuild.com/?via=cindy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#FF6F61] hover:text-[#88B04B] transition-colors underline decoration-2 underline-offset-2"
              >
                ChatandBuild
              </a>
            </p>
          </div>
          
          <div className="inline-block">
            <a
              href="https://buy.stripe.com/aFa4gzdV26wF8TT98Xg7e03"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF6F61] hover:bg-[#E85D50] text-white font-black text-lg px-6 py-3 rounded-full border-4 border-[#6B5B95] box-shadow-memphis-sm transform hover:scale-105 transition-all"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              <Coffee className="w-5 h-5" />
              Buy Cindy a Coffee ☕
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
