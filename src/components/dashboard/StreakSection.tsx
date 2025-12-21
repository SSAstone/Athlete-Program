import Image from "next/image";
import Button from "../ui/button";

interface StreakSectionProps {
    days: number;
    nextMilestone: number;
    streakStatus: string;
    weeklyData: { day: string; checked: boolean; date?: number }[];
}

export default function StreakSection({ days, nextMilestone, streakStatus, weeklyData }: StreakSectionProps) {
    return (
        <div className="rounded-3xl bg-white/90 p-4 shadow-xl text-[#141B34] backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold">Active Streak</span>
                <div className="flex items-center gap-px">
                    <Button
                        className="from-[#FDB631] to-[#EC4213] text-sm border-0"
                        style={{ boxShadow: '-4px 8px 26px 0px #FFFFFF1A inset' }}
                    >
                        {streakStatus}
                    </Button>
                    <div className="bg-white rounded-full p-2">
                        <Image src="/images/fair.png" width={24} height={24} alt="Continue" />
                    </div>
                </div>
            </div>
            <div className="mb-4 bg-white w-fit shadow-[0px_4px_4px_0px_#00000040] p-1 rounded-sm">
                <h1 className="text-[28px] font-semibold leading-tight">{days} Days</h1>
                <p className="text-[10px] text-[#141B34]/80 leading-none">Next milestone: {nextMilestone} days</p>
            </div>
            <div className="flex items-center justify-between">
                {weeklyData.map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <span className="text-[10px] text-[#141B34]/80">{item.day}</span>
                        {item.checked ? (
                            <Image src="/icons/Check.png" width={24} height={24} alt="Checked" />
                        ) : (
                            <span className="text-[10px] font-medium text-[#141B34]/80 h-6 w-6 flex items-center justify-center">
                                {item.date}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
