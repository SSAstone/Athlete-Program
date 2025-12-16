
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
            image: "/images/img.png",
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
            map: "/images/img.png",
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
            <div className="mb-6 flex items-center justify-between bg-white/80 px-6 py-5 rounded-t-2xl">
                <h2 className="section-title">Announcements preview</h2>
                <Button>
                    View More
                </Button>
            </div>

            <div className="space-y-3 px-6 pb-6">
                {announcements.map((announcement, i) => (
                    <div key={announcement.id} className="rounded-2xl bg-white px-6 py-5">
                        <div className="mb-4 flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <Image
                                    src={announcement.author.avatar || "/placeholder.svg"}
                                    alt={announcement.author.name}
                                    width={40}
                                    height={40}
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-gray-900">{announcement.author.name}</span>
                                        <span className="text-sm text-gray-500">{announcement.author.username}</span>
                                    </div>
                                    <span className="text-sm text-gray-500">{announcement.timestamp}</span>
                                </div>
                            </div>
                            {i != 0 && <div className="flex items-center gap-2">
                                <button className="rounded-lg p-2 hover:bg-gray-100">
                                    <Share2 className="h-5 w-5 text-blue-600" />
                                </button>
                                <button className="rounded-lg p-2 hover:bg-gray-100">
                                    <MoreVertical className="h-5 w-5 text-gray-600" />
                                </button>
                            </div>}
                        </div>

                        <div>
                            <h3 className="mb-2 text-[20px] font-semibold text-[#0F1419]">{announcement.content.title}</h3>

                            {announcement.content.links && (
                                <p className="mb-4 text-[16px] text-[#0F1419]">
                                    {announcement.content.links.map((link: any, idx: any) => (
                                        <span key={idx}>
                                            <a href={link.url} className="font-medium text-blue-600 hover:underline">
                                                {link.text}
                                            </a>
                                            {idx < announcement.content.links!.length - 1 && " & "}
                                        </span>
                                    ))}{" "}
                                    {announcement.content.description}
                                </p>
                            )}

                            {announcement.content.description && !announcement.content.links && (
                                <p className="mb-4 whitespace-pre-line text-sm leading-relaxed text-gray-700">
                                    {announcement.content.description}
                                </p>
                            )}

                            {announcement.content.image && (
                                <div className="mb-4 overflow-hidden rounded-xl">
                                    <img
                                        src={announcement.content.image || "/placeholder.svg"}
                                        alt="Live video session"
                                        className="h-auto w-full object-cover"
                                    />
                                </div>
                            )}

                            {announcement.content.map && (
                                <div className="mb-4 overflow-hidden rounded-xl">
                                    <img
                                        src={announcement.content.map || "/placeholder.svg"}
                                        alt="Location map"
                                        className="h-auto w-full object-cover"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {announcement.actions?.primary && (
                                    <Button className="flex items-center gap-2 rounded-2xl bg-linear-to-b from-[#FF6565] to-[#EC4213] text-white transition-colors border-0">
                                        <div className="flex p-1 items-center justify-center rounded-full bg-white/20">
                                            <Play className="h-3 w-3 fill-white" />
                                        </div>
                                        {announcement.actions.primary.label}
                                    </Button>
                                )}
                                {announcement.actions?.secondary && (
                                    <button className="flex items-center  rounded-2xl bg-[#457FF326] text-[#457FF3]  px-[20px] py-[12px] gap-2 text-[10px] transition-colors border-0">
                                        <Calendar className="h-4 w-4" />
                                        {announcement.actions.secondary.label}
                                    </button>
                                )}
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Heart className="h-5 w-5" />
                                    <span>{announcement.interactions.likes} Likes</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <MessageCircle className="h-5 w-5" />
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
