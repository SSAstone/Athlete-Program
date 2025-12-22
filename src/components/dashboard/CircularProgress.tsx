import React from 'react'

export default function CircularProgress({ percentage, fill }: { percentage: number, fill: string }) {
    const radius = 80
    const strokeWidth = 16
    const normalizedRadius = radius - strokeWidth / 2
    const circumference = normalizedRadius * 2 * Math.PI


    const gapSize = circumference * 0.2
    const availableCircumference = circumference - gapSize
    const filledLength = (percentage / 100) * availableCircumference
    const strokeDashoffset = availableCircumference - filledLength

    return (
        <div className="relative">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="58" fill="white" />

                <circle
                    cx="80"
                    cy="80"
                    r={normalizedRadius - 16}
                    fill="transparent"
                    stroke="#E0E0E0"
                    strokeWidth="3"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                />

                <circle
                    cx="80"
                    cy="80"
                    r={normalizedRadius}
                    fill="transparent"
                    stroke="#E0E0E0"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${availableCircumference} ${circumference}`}
                    strokeDashoffset={-gapSize / 2}
                    strokeLinecap="round"
                />
                <circle
                    cx="80"
                    cy="80"
                    r={normalizedRadius}
                    fill="transparent"
                    stroke={fill}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${filledLength} ${circumference}`}
                    strokeDashoffset={-gapSize / 2}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[12px] font-medium text-[#141B34] rotate-180">{percentage}%</span>
            </div>
        </div>
    )
}
