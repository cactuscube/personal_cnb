import React from 'react'
import { BookOpen, Layout, FileText, Ruler, Lightbulb } from 'lucide-react'

interface IntentItem {
  keyword: string
  intent: string
  recommended_format: string
  notes: string
}

interface ContentGuidanceProps {
  items: IntentItem[]
}

const ContentGuidance: React.FC<ContentGuidanceProps> = ({ items }) => {
  const blogItems = items.filter(item => 
    item.recommended_format.toLowerCase().includes('blog')
  )
  
  const landingPageItems = items.filter(item => 
    item.recommended_format.toLowerCase().includes('landing')
  )

  const hasH2Mention = items.some(item => 
    item.notes.toLowerCase().includes('h2')
  )

  if (blogItems.length === 0 && landingPageItems.length === 0 && !hasH2Mention) {
    return null
  }

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border-4 border-[#FF6F61] box-shadow-memphis transform -rotate-1">
      <div className="transform rotate-1">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="w-8 h-8 text-[#FF6F61]" strokeWidth={2.5} />
          <h2 className="text-3xl md:text-4xl font-black text-[#6B5B95]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            📝 Content Creation Guide
          </h2>
        </div>

        <div className="space-y-6">
          {/* Blog Post Guidance */}
          {blogItems.length > 0 && (
            <div className="bg-gradient-to-br from-[#88B04B] to-[#6B9E3E] p-6 rounded-2xl border-3 border-[#6B5B95]">
              <div className="flex items-start gap-4 mb-4">
                <BookOpen className="w-8 h-8 text-white flex-shrink-0" strokeWidth={2.5} />
                <div>
                  <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    Blog Post Guidelines
                  </h3>
                  <p className="text-white font-semibold text-lg mb-4">
                    You have {blogItems.length} keyword{blogItems.length > 1 ? 's' : ''} that need blog posts:
                  </p>
                  <ul className="space-y-2 mb-4">
                    {blogItems.map((item, index) => (
                      <li key={index} className="text-white font-bold flex items-center gap-2">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        {item.keyword}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Ruler className="w-6 h-6 text-[#88B04B] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-black text-[#6B5B95] text-lg mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                      Recommended Length
                    </h4>
                    <p className="text-[#6B5B95] font-semibold">
                      Aim for <span className="font-black text-[#FF6F61]">1,500 to 2,000 words</span> per blog post. 
                      This length is ideal for SEO and provides enough depth to thoroughly cover your topic while 
                      keeping readers engaged.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText className="w-6 h-6 text-[#88B04B] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-black text-[#6B5B95] text-lg mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                      Structure Tips
                    </h4>
                    <ul className="space-y-2 text-[#6B5B95] font-semibold">
                      <li className="flex items-start gap-2">
                        <span className="text-[#FF6F61] font-black">•</span>
                        Start with a compelling introduction (150-200 words)
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#FF6F61] font-black">•</span>
                        Break content into 4-6 main sections with clear headings
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#FF6F61] font-black">•</span>
                        Include examples, statistics, or case studies
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#FF6F61] font-black">•</span>
                        End with a strong conclusion and call-to-action
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Landing Page Guidance */}
          {landingPageItems.length > 0 && (
            <div className="bg-gradient-to-br from-[#FF6F61] to-[#E85D4F] p-6 rounded-2xl border-3 border-[#6B5B95]">
              <div className="flex items-start gap-4 mb-4">
                <Layout className="w-8 h-8 text-white flex-shrink-0" strokeWidth={2.5} />
                <div>
                  <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    Landing Page Improvements
                  </h3>
                  <p className="text-white font-semibold text-lg mb-4">
                    You have {landingPageItems.length} keyword{landingPageItems.length > 1 ? 's' : ''} that need landing pages:
                  </p>
                  <ul className="space-y-2 mb-4">
                    {landingPageItems.map((item, index) => (
                      <li key={index} className="text-white font-bold flex items-center gap-2">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        {item.keyword}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-5 space-y-3">
                <h4 className="font-black text-[#6B5B95] text-lg mb-3" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  How to Optimize Your Current Landing Page:
                </h4>
                <div className="space-y-3 text-[#6B5B95] font-semibold">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-sm">1</span>
                    <p><span className="font-black">Clear Headline:</span> Make your main benefit obvious in 5 seconds or less</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-sm">2</span>
                    <p><span className="font-black">Pain Points First:</span> Address your customer's problems before showing solutions</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-sm">3</span>
                    <p><span className="font-black">Social Proof:</span> Add testimonials, reviews, or case studies near the top</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-sm">4</span>
                    <p><span className="font-black">Strong CTA:</span> Use action-oriented buttons like "Get Started Free" instead of "Submit"</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-sm">5</span>
                    <p><span className="font-black">Remove Distractions:</span> Minimize navigation and focus on one conversion goal</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-sm">6</span>
                    <p><span className="font-black">Mobile-First:</span> Ensure your page loads fast and looks great on phones</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* H2 Explanation */}
          {hasH2Mention && (
            <div className="bg-gradient-to-br from-[#6B5B95] to-[#5A4A7D] p-6 rounded-2xl border-3 border-[#FF6F61]">
              <div className="bg-white rounded-xl p-5">
                <h3 className="text-2xl font-black text-[#6B5B95] mb-3 flex items-center gap-3" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  <span className="text-3xl">🔤</span>
                  What are H2s?
                </h3>
                <p className="text-[#6B5B95] font-semibold text-lg leading-relaxed mb-4">
                  <span className="font-black text-[#FF6F61]">H2s are section headings</span> in your content — 
                  think of them as chapter titles in a book. They break up your content into digestible sections 
                  and help both readers and search engines understand your content structure.
                </p>
                <div className="bg-[#FFE5E5] rounded-lg p-4 border-2 border-[#FF6F61]">
                  <p className="text-[#6B5B95] font-bold mb-2">Example for "keyword research tools":</p>
                  <ul className="space-y-2 text-[#6B5B95] font-semibold">
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF6F61] font-black">H2:</span>
                      What Are Keyword Research Tools?
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF6F61] font-black">H2:</span>
                      Top 5 Keyword Research Tools in 2024
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF6F61] font-black">H2:</span>
                      How to Choose the Right Tool for Your Business
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContentGuidance
