const leaderboardPlayers = [
    {
        rank: 2,
        name: "Cameron C.",
        points: 293,
        avatar: "/images/Avatar.png",
        isPodium: true,
        podiumColor: "silver",
    },
    {
        rank: 1,
        name: "Marcus Williams",
        points: 327,
        avatar: "/images/Avatar.png",
        isPodium: true,
        podiumColor: "blue",
    },
    {
        rank: 3,
        name: "Cameron C.",
        points: 231,
        avatar: "/images/Avatar.png",
        isPodium: true,
        podiumColor: "orange",
    },
    {
        rank: 4,
        name: "Jane Cooper",
        points: 210,
        avatar: "/images/a.png",
    },
    {
        rank: 5,
        name: "Ronald Richards",
        points: 197,
        avatar: "/images/a.png",
    },
    {
        rank: 6,
        name: "Marvin McKinney",
        points: 185,
        avatar: "/images/Avatar.png",
    },
    {
        rank: 7,
        name: "Kristin Watson",
        points: 184,
        avatar: "/images/Avatar.png",
    },
    {
        rank: 8,
        name: "Esther Howard",
        points: 172,
        avatar: "/images/Avatar.png",
    },
]

import Image from 'next/image'
import Button from '../ui/button'

export const Leaderboard = () => {
    return (
        <div className="card">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="section-title">Leaderboard</h2>
                <Button>
                    View More
                </Button>
            </div>

            <div className="relative rounded-2xl bg-[#FFFFFFA8] px-8 pb-8 pt-6">
                <div className="absolute inset-0 z-0  rounded-2xl">
                    <Image
                        src="/images/shadow.png"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-center  rounded-2xl"
                    />
                </div>
                <div className="mb-8 text-center">
                    <h3 className="text-lg font-semibold text-gray-900">Jan 2025</h3>
                </div>
                <div className="mb-8 flex items-end justify-center gap-4">
                    {leaderboardPlayers
                        .filter((player) => player.isPodium)
                        .sort((a, b) => {
                            // Sort to display: 2nd, 1st, 3rd
                            if (a.rank === 1) return -1
                            if (b.rank === 1) return 1
                            return a.rank - b.rank
                        })
                        .map((player, index) => {
                            const positions = [
                                { order: 2, height: "h-44", imageSize: "h-24 w-24", labelHeight: "h-16" },
                                { order: 1, height: "h-56", imageSize: "h-28 w-28", labelHeight: "h-20" },
                                { order: 3, height: "h-40", imageSize: "h-24 w-24", labelHeight: "h-16" },
                            ]
                            const position = positions[index]
                            const borderColor =
                                player.podiumColor === "blue"
                                    ? "border-blue-500"
                                    : player.podiumColor === "orange"
                                        ? "border-orange-500"
                                        : "border-gray-400"
                            const bgColor =
                                player.podiumColor === "blue"
                                    ? "bg-blue-500"
                                    : player.podiumColor === "orange"
                                        ? "bg-orange-500"
                                        : "bg-gray-400"
                            const textColor = player.rank === 1 ? "text-blue-600" : "text-gray-900"

                            return (
                                <div key={player.rank} className="relative flex flex-col items-center">
                                    {/* Medal/Trophy Icon */}
                                    <div className="absolute -top-3 right-0 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
                                        <span className="text-lg">{player.rank === 1 ? "🏆" : player.rank === 2 ? "🥈" : "🥉"}</span>
                                    </div>

                                    {/* Player Image */}
                                    <div
                                        className={`relative mb-3 overflow-hidden rounded-2xl border-4 ${borderColor} ${position.imageSize}`}
                                    >
                                        <img
                                            src={player.avatar || "/placeholder.svg"}
                                            alt={player.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    {/* Podium */}
                                    <div className={`relative w-32 ${position.height} rounded-t-2xl ${bgColor} shadow-lg`}>
                                        <div className={`flex ${position.labelHeight} items-center justify-center`}>
                                            <span className="text-2xl font-bold text-white">{player.points}</span>
                                        </div>
                                        <div className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-white px-3 py-2">
                                            <p className={`text-center text-sm font-semibold ${textColor}`}>{player.name}</p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                </div>
            </div>
            <div className="space-y-[14px] mt-4">
                {leaderboardPlayers
                    .filter((player) => !player.isPodium)
                    .map((player, index) => (
                        <div key={player.rank} className="flex items-center gap-4 rounded-xl bg-white px-5 py-3">
                            <span className="text-sm font-semibold text-[#141B34]">#{player.rank}</span>
                            <div className="relative">
                                {index === 0 || index === 1 ? (
                                    <div className="">
                                        <div className="flex items-center justify-center w-16 h-16 absolute -top-[30px]">
                                            <div className="w-15 h-15 rotate-45 rounded-xl border-[3px] border-blue-500 overflow-hidden shadow-sm flex items-center justify-center bg-gray-200">
                                                <Image
                                                    src={player.avatar || "/placeholder.svg"}
                                                    alt={player.name}
                                                    width={60}
                                                    height={60}
                                                    className="w-[160%] h-[160%] max-w-none object-cover -rotate-45"
                                                />
                                            </div>
                                        </div>
                                        <div className=" h-1 w-17"></div>
                                    </div>
                                ) : (
                                    <div className=" inset-0 h-12 w-12 rounded-full overflow-hidden">
                                        <Image
                                            src={player.avatar || "/placeholder.svg"}
                                            alt={player.name}
                                            width={48}
                                            height={48}
                                            className={"h-12 w-12 object-cover"}
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="flex-1">
                                <h4 className="text-base font-semibold text-[#141B34]">{player.name}</h4>
                                <p className="text-sm text-[#141B34]/70">{player.points}</p>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    )
}
