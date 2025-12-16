import { Star } from "lucide-react";
import Button from "../ui/button";
import Image from "next/image";

const feedbacks = [
    {
        id: 1,
        coach: "Coach Sarah",
        time: "2h ago",
        message:
            "Great progress on your strength training! 💪 Stay consistent and keep challenging yourself. You're getting stronger every day — keep pushing! 🚀",
        rating: 4,
        avatar: "/images/Coach.png",
    },
    {
        id: 2,
        coach: "Coach Sarah",
        time: "3h ago",
        message:
            "Your squat form is looking much better! 🏋️ Stay focused on technique each rep. Keep it up—you're building real strength! 🔥",
        rating: 4.5,
        avatar: "/images/Coach.png",
    },
    {
        id: 3,
        coach: "Coach Sarah",
        time: "4h ago",
        message:
            "Solid improvement on your squat technique! Each rep looks more confident. Keep driving forward—you're doing great! 🚀",
        rating: 6,
        avatar: "/images/Coach.png",
    },
]


export function CoachFeedback() {
    return (
        <div className="card">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="section-title">Coach Feedback</h3>
                <Button>
                    View More
                </Button>
            </div>

            <div className="space-y-4">
                {feedbacks.map((feedback) => (
                    <div key={feedback.id} className="rounded-xl bg-[#FFFFFF6B] p-4">
                        <div className="flex items-start gap-4">
                            <Image
                                src={feedback.avatar || "/placeholder.svg"}
                                alt={feedback.coach}
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-[#141B34]">{feedback.coach}</h3>
                                        <p className="text-sm text-[#141B34]/70">{feedback.time}</p>
                                    </div>
                                    <div className="flex gap-1">
                                        {[...Array(Math.floor(feedback.rating))].map((_, i) => (
                                            <Image key={i} src="/icons/star.png" alt="star" width={14} height={14} />
                                        ))}
                                        {feedback.rating % 1 > 0 && (
                                            <Image src="/icons/star-half.png" alt="half-star" width={14} height={14} />
                                        )}
                                    </div>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-[#141B34]/70">{feedback.message}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
