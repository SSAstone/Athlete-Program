const leaderboardPlayers = [
    {
        rank: 2,
        name: "Cameron C.",
        points: 293,
        avatar: "/images/a.png",
        isPodium: true,
        podiumColor: "silver",
    },
    {
        rank: 1,
        name: "Marcus Williams",
        points: 327,
        avatar: "/images/a.png",
        isPodium: true,
        podiumColor: "blue",
    },
    {
        rank: 3,
        name: "Cameron Cameron",
        points: 231,
        avatar: "/images/a.png",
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

            <div className="relative rounded-2xl bg-[#FFFFFFA8] lg:px-8 px-2 pb-8 pt-6 min-h-[550px] md:min-h-[400px]">
                <div className="absolute inset-0 z-0  rounded-2xl">
                    <Image
                        src="/images/shadow.png"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-center  rounded-2xl"
                    />
                </div>
                <div className="mb-0 md:mb-6 text-center relative z-50">
                    <h3 className="text-base font-medium text-[#141B34]">Jan 2025</h3>
                </div>
                <div className="mb-8 flex flex-wrap items-start justify-around gap-20 lg:gap-2">
                    {leaderboardPlayers
                        .filter((player) => player.isPodium)
                        .sort((a, b) => {
                            const order = [2, 1, 3]
                            return order.indexOf(a.rank) - order.indexOf(b.rank)
                        })
                        .map((player, index) => {
                            const positions = [
                                { order: 2, height: "h-[112px]", imageSize: "h-[112px] w-[96px]", labelHeight: "h-16" },
                                { order: 1, height: "h-[141px]", imageSize: "h-[141px] w-[122px]", labelHeight: "h-20" },
                                { order: 3, height: "h-[112px]", imageSize: "h-[112px] w-[96px]", labelHeight: "h-16" },
                            ]
                            const position = positions[index]

                            return (
                                <div className={`relative ${index === 0 ? "pt-12" : index === 2 ? "pt-12" : ""}`}>
                                    <div key={player.rank} className={`relative z-20 flex flex-col items-center justify-center py-2 px-[6px]`}>
                                        <div className={`flex flex-col items-center justify-center`}>
                                            <div
                                                className={`relative overflow-hidden ${position.imageSize} ${index === 0 ? 'rounded-[4px]' : index === 2 ? 'rounded-[4px]' : 'rounded-[8px]'}`}
                                            >
                                                <Image
                                                    src={player.avatar || "/placeholder.svg"}
                                                    alt={player.name}
                                                    width={121}
                                                    height={140}
                                                    className={`object-cover ${position.imageSize}`}
                                                />
                                            </div>
                                        </div>
                                        <div className="absolute -bottom-17 left-1/2 -translate-x-1/2 flex flex-col items-center">
                                            {index !== 1 && <div className="w-[96px] py-[9px] pb-2">
                                                <h3 className="text-sm font-semibold text-[#141B34] text-center line-clamp-1">{player.name}</h3>
                                            </div>}

                                            {index !== 1 && <p className={`text-center px-2.5 w-fit py-[1.5px] rounded-full text-white text-[18px] font-bold mb-2 ${index === 0 ? 'silver-card text-black!' : index === 2 ? 'gold-card' : ''}`}>
                                                {player.points}
                                            </p>}
                                        </div>
                                    </div>
                                    {<div className={`absolute z-30 ${index === 1 ? '-right-3 -top-3' : '-right-3 top-10'}`}>
                                        <Image
                                            src={`/images/rank-${player.rank}.png`}
                                            alt="Medal"
                                            width={38}
                                            height={52}
                                        />
                                    </div>}
                                    {index === 1 && <div className="absolute z-30 left-1/2 -bottom-24 -translate-x-1/2 text-center flex flex-col items-center">
                                        <p className=' points-badge px-2.5 w-fit py-[1.5px] rounded-full text-white text-[18px] font-bold mb-1'>
                                            {player.points}
                                        </p>
                                        <p className="text-[20px] italic font-bold text-[#276AEE]">{player.name}</p>
                                    </div>}


                                    {index === 0 && <div className="absolute z-10 left-1/2 -bottom-12 -translate-x-1/2 h-[180px] w-[116px]">
                                        <Image
                                            src={"/images/rank2-bg.png"}
                                            alt={player.name}
                                            width={116}
                                            height={180}
                                            className={`object-cover h-[180px] w-[116px]`}
                                        />
                                    </div>}
                                    {index === 2 && <div className="absolute z-10 left-1/2 -bottom-12 -translate-x-1/2 h-[180px] w-[116px]">
                                        <Image
                                            src={"/images/rank3-bg.png"}
                                            alt={player.name}
                                            width={116}
                                            height={180}
                                            className={`object-cover h-[180px] w-[116px]`}
                                        />
                                    </div>}

                                    {index === 1 && <div className="absolute z-10 left-1/2 -bottom-[119px] -translate-x-1/2 h-[287px] w-[153px]">
                                        <Image
                                            src={"/images/rank1-bg.png"}
                                            alt={player.name}
                                            width={153}
                                            height={287}
                                            className={`object-cover h-[287px] w-[153px]`}
                                        />
                                    </div>}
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
                                        <div className="flex items-center justify-center w-14 h-14 absolute -top-[26px]">
                                            <div className="w-14 h-14 rotate-45 rounded-xl border-[3px] border-blue-500 overflow-hidden shadow-sm flex items-center justify-center bg-gray-200">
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
                                <h4 className="title-text">{player.name}</h4>
                                <p className="text-sm text-[#141B34]/70">{player.points}</p>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    )
}
