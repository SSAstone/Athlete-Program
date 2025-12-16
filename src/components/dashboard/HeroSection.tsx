import { Zap, Users, Trophy, TrendingUp } from "lucide-react";
import Image from "next/image";
import CircularProgress from "./CircularProgress";
import Button from "../ui/button";

export function HeroSection() {
    return (
        <div className="relative mb-8 w-full overflow-hidden rounded-3xl bg-slate-900 text-white h-[427px]">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/Fundamentals.png"
                    alt="Hero Background"
                    fill
                    priority
                    className=" object-center opacity-60"
                />
                {/* <div className="absolute inset-0 from-slate-900 via-slate-900/60 to-transparent z-10" /> */}
            </div>

            <div className="relative z-20 flex flex-col justify-between h-full">
                <h2 className="mb-2 text-4xl font-bold tracking-tight md:text-5xl p-[28px]">The QB Fundamentals</h2>

                <div
                    className="grid gap-4 md:grid-cols-4 items-end p-[28px] pt-0"
                    style={{
                        background: "linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 1))"
                    }}
                >
                    <div className="col-span-3 flex items-end gap-4">
                        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-sm flex items-center gap-4 basis-[15%]">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                                <Users className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-500">Total Athletes</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-bold">65</span>
                                    <span className="text-xs font-semibold text-green-500 flex items-center">
                                        +12 <TrendingUp className="h-3 w-3 ml-0.5" />
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-sm flex items-center gap-4 basis-[25%]">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                                <Trophy className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-500">Projected Ranking</p>
                                <span className="text-xl font-bold">#5</span>
                            </div>
                        </div>

                        {/* Stat Card 3 */}
                        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-sm flex items-center justify-between basis-[30%]">
                            <div>
                                <p className="text-xs font-medium text-slate-500">Consistency Score</p>
                                <p className="text-[10px] text-slate-400">last 30 days</p>
                            </div>

                            <div className="relative h-12 w-12 flex items-center justify-center">
                                <CircularProgress percentage={35} />
                            </div>
                        </div>

                        {/* Stat Card 4 */}
                        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-sm flex items-center justify-between basis-[30%]">
                            <div>
                                <p className="text-xs font-medium text-slate-500">Weekly Progress</p>
                            </div>
                            {/* Radial Progress Placeholder */}
                            <div className="relative h-12 w-12 flex items-center justify-center rounded-full border-4 border-green-100 border-t-green-500">
                                <span className="text-xs font-bold text-green-600">35%</span>
                            </div>
                        </div>
                    </div>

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
                        <div className="flex justify-between">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                <div key={i} className="flex flex-col items-center gap-1">
                                    <span className="text-[10px] text-slate-400">{day}</span>
                                    {i < 4 ? (
                                        <div className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center">
                                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                    ) : (
                                        <span className="text-[10px] font-medium text-[#141B34]/80">{23 + i}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
