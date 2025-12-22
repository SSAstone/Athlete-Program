
const announcements = [
    {
        id: 1,
        author: {
            name: "Sam Guy",
            username: "@samguy",
            avatar: "/images/Avatar.png",
        },
        timestamp: "8 hour ago",
        content: {
            title: "Live video session",
            links: [
                { text: "COACH GORDAN", url: "#" },
                { text: "COACH MCCULLUM", url: "#" },
            ],
            description: "Live video session",
            image: "/images/Img.png",
        },
        interactions: {
            likes: 20,
            replies: 34,
        },
        actions: {
            primary: { label: "Join LIVE", variant: "live" },
            secondary: { label: "RSVP to Practice", variant: "rsvp" },
        },
    },
    {
        id: 2,
        author: {
            name: "Sam Guy",
            username: "@samguy",
            avatar: "/images/Avatar.png",
        },
        timestamp: "8 hour ago",
        content: {
            title: "Casual Ride!",
            description:
                "Join us for our Friday morning casual bike ride around central park! We will meet you all @6AM EST\nnear Great Lawn Softball Field 7!",
            map: "/images/Img.png",
        },
        interactions: {
            likes: 0,
            replies: 0,
        },
    },
]

import { Calendar, Heart, MessageCircle, MoreVertical, Play, Share2 } from 'lucide-react'
import Button from '../ui/button'
import Image from 'next/image'


export default function Announcements() {
    return (
        <div className="card p-0">
            <div className="mb-6 flex items-center justify-between bg-white/50 px-6 py-5 rounded-t-2xl">
                <h2 className="section-title">Announcements preview</h2>
                <Button>
                    View More
                </Button>
            </div>

            <div className="space-y-3 px-6 pb-6">
                {announcements.map((announcement, i) => (
                    <div key={announcement.id} className="rounded-2xl bg-white px-6 py-5">
                        <div className="mb-4 flex flex-wrap items-start justify-between">
                            <div className="flex items-center gap-2">
                                <Image
                                    src={announcement.author.avatar || "/placeholder.svg"}
                                    alt={announcement.author.name}
                                    width={40}
                                    height={40}
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                                <div>
                                    <div className="flex items-center text-base gap-1">
                                        <span className="font-semibold text-gray-900">{announcement.author.name}</span>
                                        <span className="text-[#536471]">{announcement.author.username}</span>
                                    </div>
                                    <p className="text-[10px] text-[#141B3499] mt-1">{announcement.timestamp}</p>
                                </div>
                            </div>
                            {i != 0 && <div className="flex items-center gap-2">
                                <button className="rounded-lg p-2 hover:bg-gray-100">
                                    <Image src="/icons/share.svg" alt="Play Icon" width={18} height={18} />
                                </button>
                                <button className="rounded-lg p-2 hover:bg-gray-100">
                                    <MoreVertical className="h-5 w-5 text-gray-600" />
                                </button>
                            </div>}
                        </div>

                        <div>
                            <h3 className="mb-2 text-[20px] font-semibold text-[#0F1419]">{announcement.content.title}</h3>

                            {announcement.content.links && (
                                <p className="mb-2 text-[14px] text-[#0F1419]">
                                    {announcement.content.links.map((link: any, idx: any) => (
                                        <span key={idx}>
                                            <a href={link.url} className="font-medium text-[#5C8FF7] hover:underline">
                                                {link.text}
                                            </a>
                                            {idx < announcement.content.links!.length - 1 && " & "}
                                        </span>
                                    ))}{" "}
                                    {announcement.content.description}
                                </p>
                            )}

                            {announcement.content.description && !announcement.content.links && (
                                <p className="mb-2 whitespace-pre-line text-sm leading-relaxed text-[#141B34B2]">
                                    {announcement.content.description}
                                </p>
                            )}

                            {announcement.content.image && (
                                <div className="mb-6 overflow-hidden rounded-xl relative">
                                    <Image
                                        src={announcement.content.image || "/placeholder.svg"}
                                        alt="Location map"
                                        width={570}
                                        height={221}
                                        className="h-auto w-full object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Image src="/icons/play-3.png" alt="Play" className="h-[44px] w-[44px]" width={44} height={44} />
                                    </div>
                                </div>
                            )}

                            {announcement.content.map && (
                                <div className="mb-4 overflow-hidden rounded-xl relative">
                                    <Image
                                        src={announcement.content.map || "/placeholder.svg"}
                                        alt="Location map"
                                        width={570}
                                        height={221}
                                        className="h-auto w-full object-cover"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Image src="/icons/play-3.png" alt="Play" className="h-[44px] w-[44px]" width={44} height={44} />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between">
                            <div className="flex items-center gap-1.5">
                                {announcement.actions?.primary && (
                                    <Button className="flex items-center gap-2 rounded-[12px] bg-linear-to-b from-[#FF6565] to-[#EC4213] text-white transition-colors border-0">
                                        <Image src="/icons/play.svg" alt="Play Icon" width={16} height={16} />
                                        {announcement.actions.primary.label}
                                    </Button>
                                )}
                                {announcement.actions?.secondary && (
                                    <button className="flex items-center  rounded-[12px] bg-[#457FF326] text-[#457FF3]  px-[20px] py-[12px] gap-2 text-[10px] transition-colors border-0 flex-shrink-0">
                                        <Image src="/icons/PDF.svg" alt="Play Icon" width={16} height={16} />
                                        {announcement.actions.secondary.label}
                                    </button>
                                )}
                            </div>
                            <div className="flex items-center gap-6 mt-4 md:mt-0">
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <Image src="/icons/heart.svg" alt="Play Icon" width={16} height={16} />
                                    <span>{announcement.interactions.likes} Likes</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <Image src="/icons/message.svg" alt="Play Icon" width={20} height={20} />
                                    <span>{announcement.interactions.replies} Replies</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
