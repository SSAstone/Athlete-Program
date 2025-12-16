import React from 'react'

export default function CircularProgress({ percentage, fill }: { percentage: number, fill: string }) {
    const radius = 80
    const strokeWidth = 16
    const normalizedRadius = radius - strokeWidth / 2
    const circumference = normalizedRadius * 2 * Math.PI
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
        <div className="relative">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="74" fill="#d4f4e7" className="opacity-60" />
                <circle cx="80" cy="80" r="60" fill="white" />
                <circle
                    cx="80"
                    cy="80"
                    r={normalizedRadius}
                    fill="transparent"
                    stroke="#e0e0e0"
                    strokeWidth={strokeWidth}
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                />
                <circle
                    cx="80"
                    cy="80"
                    r={normalizedRadius}
                    fill="transparent"
                    stroke={fill}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${circumference} ${circumference}`}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-semibold text-[#141B34]">{percentage}%</span>
            </div>
        </div>
    )
}
