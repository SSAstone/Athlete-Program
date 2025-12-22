import { SlidersVertical } from "lucide-react";
import Image from "next/image";
import Button from "../ui/button";

const activities = [
    {
        user: "Coach Bronson",
        action: "added a task",
        message: "Check the itinerary for optimization suggestions.",
        time: "1min ago",
        initial: "CB",
        bg: "bg-blue-50 text-blue-600"
    },
    {
        user: "Coach Johnny",
        action: "gave feedback on your submission",
        message: "",
        hasButton: true,
        time: "1min ago",
        initial: "CJ",
        bg: "bg-blue-50 text-blue-600"
    },
    {
        user: "Coach Sarah",
        action: "replied to your comment",
        message: "Check the itinerary for optimization suggestions.",
        time: "1min ago",
        initial: "CS",
        bg: "bg-blue-50 text-blue-600"
    }
]

export function ActivityFeed() {
    return (
        <div className="card pb-0">
            <div className="mb-4 flex flex-col flex-wrap sm:flex-row items-start sm:items-center justify-between gap-2">
                <h3 className="section-title flex items-center flex-shrink-0">
                    Recent Activity
                    <span className="inline-flex items-center rounded-full text-[10px] font-bold text-[#F20004]">
                        <span className="mx-1.5 h-1.5 w-1.5 rounded-full bg-[#F20004] animate-[pulse_1.5s_ease-in-out_infinite] shadow-[0_0_6px_rgba(242,0,4,0.8)]" />
                        LIVE
                    </span>
                </h3>
                <div className="flex gap-[18px]">
                    <button className="bg-white p-3 rounded-full">
                        <SlidersVertical className="h-4 w-4 text-slate-600" />
                    </button>
                    <Button>
                        View More
                    </Button>
                </div>
            </div>

            <div className="">
                {activities.map((activity, i) => (
                    <div key={i} className="rounded-xl hover:bg-white/40 md:px-5 py-4">
                        <div className="flex items-start gap-4">
                            <div className="flex p-3 items-center justify-center rounded-full bg-white">
                                <Image src={"/icons/vue.png"} alt="vue" width={24} height={24} />
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                    <p className="title-text">
                                        <span className="font-semibold">{activity.user} {activity.hasButton ? activity.action : activity.action}</span>
                                    </p>
                                    <span className="text-xs text-[#2C4AFF] flex-shrink-0">{activity.time} </span>
                                </div>
                                {activity.hasButton ? null : (activity.message && <p className="mt-1 text-sm text-[#141B34]/80">{activity.message}</p>)}
                                {activity.hasButton && (
                                    <Button>
                                        View Feedback
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
