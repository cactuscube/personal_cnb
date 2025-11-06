import React from 'react'

const GeometricShapes: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Circles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-[#FF6F61] rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-[#88B04B] rounded-full opacity-30"></div>
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-[#F7CAC9] rounded-full opacity-25"></div>
      <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-[#6B5B95] rounded-full opacity-35 animate-pulse"></div>
      
      {/* Triangles */}
      <div className="absolute top-1/4 right-10 w-0 h-0 border-l-[50px] border-l-transparent border-r-[50px] border-r-transparent border-b-[80px] border-b-[#FF6F61] opacity-30 rotate-12"></div>
      <div className="absolute bottom-1/3 left-20 w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[60px] border-b-[#88B04B] opacity-25 -rotate-45"></div>
      
      {/* Squares */}
      <div className="absolute top-1/3 left-1/3 w-16 h-16 bg-[#6B5B95] opacity-20 rotate-45"></div>
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-[#F7CAC9] opacity-30 rotate-12"></div>
      
      {/* Zigzag lines */}
      <div className="absolute top-1/2 left-0 w-full h-2 zigzag-border opacity-20"></div>
      
      {/* More decorative elements */}
      <div className="absolute top-20 right-1/3 w-12 h-12 border-4 border-[#FF6F61] rounded-full opacity-40"></div>
      <div className="absolute bottom-10 left-1/2 w-16 h-16 border-4 border-[#88B04B] opacity-30 rotate-45"></div>
    </div>
  )
}

export default GeometricShapes
