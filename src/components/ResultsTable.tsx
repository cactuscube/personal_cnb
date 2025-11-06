import React from 'react'
import { FileText, Target, Lightbulb } from 'lucide-react'

interface IntentItem {
  keyword: string
  intent: string
  recommended_format: string
  notes: string
}

interface ResultsTableProps {
  items: IntentItem[]
}

const getIntentColor = (intent: string) => {
  const intentLower = intent.toLowerCase()
  if (intentLower.includes('commercial')) return 'bg-[#FF6F61]'
  if (intentLower.includes('informational')) return 'bg-[#88B04B]'
  if (intentLower.includes('transactional')) return 'bg-[#6B5B95]'
  if (intentLower.includes('navigational')) return 'bg-[#F7CAC9]'
  return 'bg-[#FFD700]'
}

const getFormatIcon = (format: string) => {
  const formatLower = format.toLowerCase()
  if (formatLower.includes('blog')) return <FileText className="w-5 h-5" />
  if (formatLower.includes('comparison')) return <Target className="w-5 h-5" />
  return <Lightbulb className="w-5 h-5" />
}

const ResultsTable: React.FC<ResultsTableProps> = ({ items }) => {
  return (
    <div className="bg-white rounded-3xl p-4 md:p-8 border-4 border-[#6B5B95] box-shadow-memphis transform -rotate-1">
      <div className="transform rotate-1">
        <h2 className="text-3xl md:text-4xl font-black text-[#6B5B95] mb-6 text-center" style={{ fontFamily: "'Fredoka', sans-serif" }}>
          📊 Your Results
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-4 border-[#FF6F61]">
                <th className="text-left p-4 font-black text-lg md:text-xl text-[#6B5B95]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  Keyword
                </th>
                <th className="text-left p-4 font-black text-lg md:text-xl text-[#6B5B95]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  Intent
                </th>
                <th className="text-left p-4 font-black text-lg md:text-xl text-[#6B5B95]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  Format
                </th>
                <th className="text-left p-4 font-black text-lg md:text-xl text-[#6B5B95]" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr 
                  key={index} 
                  className="border-b-2 border-[#F7CAC9] hover:bg-[#FFE5E5] transition-colors"
                >
                  <td className="p-4 font-bold text-[#6B5B95]">
                    {item.keyword}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-white font-bold text-sm ${getIntentColor(item.intent)}`}>
                      {item.intent}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-2 px-3 py-2 bg-[#88B04B] text-white rounded-xl font-bold">
                      {getFormatIcon(item.recommended_format)}
                      {item.recommended_format}
                    </span>
                  </td>
                  <td className="p-4 text-[#6B5B95] font-semibold">
                    {item.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ResultsTable
