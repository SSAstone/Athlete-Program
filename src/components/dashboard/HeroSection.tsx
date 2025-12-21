import { Users, Trophy } from "lucide-react";
import Image from "next/image";
import StatCard from "./StatCard";
import StreakSection from "./StreakSection";
import Button from "../ui/button";

const stats = [
    {
        title: "Total Athletes",
        value: 65,
        icon: Users,
        trend: { value: "+12", positive: true },
        className: "md:basis-[18%]"
    },
    {
        title: "Projected Ranking",
        value: "#5",
        icon: Trophy,
        className: "md:basis-[26%]"
    },
    {
        title: "Consistency Score",
        value: "",
        icon: Users,
        progress: {
            percentage: 35,
            fill: "#276AEE",
            subtext: "last 30 days"
        },
        className: "md:basis-[28%]"
    },
    {
        title: "Weekly Progress",
        value: "",
        icon: Users,
        progress: {
            percentage: 80,
            fill: "#12D85B"
        },
        className: "md:basis-[28%]"
    }
];

const weeklyData = [
    { day: 'M', checked: true },
    { day: 'T', checked: true },
    { day: 'W', checked: true },
    { day: 'T', checked: true },
    { day: 'F', checked: false, date: 27 },
    { day: 'S', checked: false, date: 28 },
    { day: 'S', checked: false, date: 29 },
];

export function HeroSection() {
    return (
        <div className="relative w-full overflow-hidden rounded-3xl bg-slate-900 text-white min-h-[427px] md:h-[427px]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/Fundamentals.png"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover object-center opacity-60"
                />
            </div>

            <div className="relative z-20 flex flex-col justify-between h-full">
                {/* Header Title with Glass Effect */}
                <div className="p-[28px]">
                    <h2 className="text-4xl font-bold tracking-tight md:text-5xl backdrop-blur-sm bg-black/10 w-fit px-4 py-2 rounded-xl border border-white/10 shadow-2xl">
                        The QB Fundamentals
                    </h2>
                </div>

                {/* Bottom Section: Stats and Streak */}
                <div
                    className="grid gap-4 grid-cols-1 md:grid-cols-4 items-end p-4 md:p-[28px] pt-0"
                    style={{
                        background: "linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 1))"
                    }}
                >
                    <div className="col-span-1 md:col-span-3 grid grid-cols-2 md:flex items-end gap-2 md:gap-1">
                        {stats.map((stat, index) => (
                            <StatCard
                                key={index}
                                title={stat.title}
                                value={stat.value}
                                icon={stat.icon}
                                trend={stat.trend}
                                progress={stat.progress}
                                className={`basis-full ${stat.className}`}
                            />
                        ))}
                    </div>

                    <div className="col-span-1">
                        <div className="rounded-3xl bg-white/90 p-4 shadow-xl text-[#141B34]">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold">Active Streak</span>
                                <div className="flex items-center gap-px">
                                    <Button
                                        className="from-[#FDB631] to-[#EC4213] text-sm border-0"
                                        style={{ boxShadow: '-4px 8px 26px 0px #FFFFFF1A inset' }}
                                    >
                                        Hot Streak
                                    </Button>
                                    <div className="bg-white rounded-full p-2">

                                        <Image src="/images/fair.png" width={24} height={24} alt="Continue" />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-4 bg-white w-fit shadow-[0px_4px_4px_0px_#00000040]">
                                <h1 className="text-[28px] font-semibold leading-[75%]">12 Days</h1>
                                <p className="text-[10px] text-[#141B34]/80 leading-0 inline-block">Next milestone: 15 days</p>
                            </div>
                            <div className="flex items-center  justify-between">
                                {weeklyData.map((day, i) => (
                                    <div key={i} className="flex flex-col items-center gap-1">
                                        <span className="text-[10px] text-[#141B34]/80">{day.day}</span>
                                        {i < 4 ? (
                                            <Image src="/icons/Check.png" width={24} height={24} alt="Continue" />
                                        ) : (
                                            <span className="text-[10px] font-medium text-[#141B34]/80 h-6 w-6 flex items-center justify-center">{23 + i}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

