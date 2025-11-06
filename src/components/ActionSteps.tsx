import React from 'react'
import { CheckSquare, ArrowRight } from 'lucide-react'

interface IntentItem {
  keyword: string
  intent: string
  recommended_format: string
  notes: string
}

interface ActionStepsProps {
  items: IntentItem[]
}

const getActionText = (item: IntentItem) => {
  const format = item.recommended_format.toLowerCase()
  
  if (format.includes('blog')) {
    return `Create a BLOG for: "${item.keyword}" → angle: explain, educate, SEO-optimized H2s.`
  }
  
  if (format.includes('comparison')) {
    return `Create a COMPARISON PAGE for: "${item.keyword}" → angle: vendor/features/pricing side-by-side.`
  }
  
  if (format.includes('landing')) {
    return `Create a LANDING PAGE for: "${item.keyword}" → angle: pain → solution → proof → CTA.`
  }
  
  if (format.includes('tool')) {
    return `Create a TOOL PAGE for: "${item.keyword}" → angle: interactive calculator/generator with clear value.`
  }
  
  if (format.includes('faq')) {
    return `Create an FAQ PAGE for: "${item.keyword}" → angle: answer common questions with schema markup.`
  }
  
  if (format.includes('video')) {
    return `Create a VIDEO for: "${item.keyword}" → angle: visual demonstration, tutorial, or explainer.`
  }
  
  return `Create a ${item.recommended_format.toUpperCase()} for: "${item.keyword}" → ${item.notes}`
}

const ActionSteps: React.FC<ActionStepsProps> = ({ items }) => {
  return (
    <div className="bg-gradient-to-br from-[#88B04B] to-[#6B5B95] rounded-3xl p-6 md:p-8 border-4 border-[#FF6F61] box-shadow-memphis transform rotate-1">
      <div className="transform -rotate-1">
        <div className="flex items-center gap-3 mb-6">
          <CheckSquare className="w-8 h-8 text-white" strokeWidth={3} />
          <h2 className="text-3xl md:text-4xl font-black text-white" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            🎯 Action Steps
          </h2>
        </div>
        
        <div className="space-y-4">
          {items.map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-5 border-3 border-[#FF6F61] hover:scale-105 transition-transform"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-[#FF6F61] text-white rounded-full flex items-center justify-center font-black text-lg">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-[#6B5B95] font-bold text-lg leading-relaxed">
                    {getActionText(item)}
                  </p>
                </div>
                <ArrowRight className="flex-shrink-0 w-6 h-6 text-[#88B04B]" strokeWidth={3} />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 bg-[#FFE5E5] rounded-2xl p-5 border-3 border-[#FF6F61]">
          <p className="text-[#6B5B95] font-bold text-center text-lg">
            💡 Pro Tip: Start with the highest-priority keywords based on your business goals!
          </p>
        </div>
      </div>
    </div>
  )
}

export default ActionSteps
