import { LucideIcon, TrendingUp } from "lucide-react";
import CircularProgress from "./CircularProgress";
import Image from "next/image";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: string;
    trend?: {
        value: string;
        positive: boolean;
    };
    progress?: {
        percentage: number;
        fill: string;
        subtext?: string;
    };
    className?: string;
}

export default function StatCard({ title, value, icon, trend, progress, className = "" }: StatCardProps) {
    if (progress) {
        return (
            <div className={`rounded-2xl bg-white p-4 text-slate-900 shadow-sm flex items-center justify-between ${className}`}>
                <div>
                    <p className="text-xs font-medium text-[#141B34]">{title}</p>
                    {progress.subtext && <p className="text-[10px] text-[#141B34]/80 mt-1">{progress.subtext}</p>}
                </div>

                <div className="relative h-11 w-11 flex items-center justify-center rotate-180">
                    <CircularProgress percentage={progress.percentage} fill={progress.fill} />
                </div>
            </div>
        );
    }

    return (
        <div className={`rounded-2xl bg-white p-4 text-slate-900 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 ${className}`}>
            <div className="flex p-[10px] items-center justify-center rounded-full bg-white/30 backdrop-blur-md border border-white/40">
                <Image src={icon} alt="Icon" width={16} height={16} />
            </div>
            <div>
                <p className="text-[12px] font-medium text-[#141B34] line-clamp-1 leading-[17px] tracking-[-0.24px]">{title}</p>
                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-[#141B34]">{value}</span>
                    {trend && (
                        <span className={`text-xs font-semibold ${trend.positive ? 'text-green-500' : 'text-red-500'} flex items-center`}>
                            {trend.value} {trend.positive && <TrendingUp className="h-3 w-3 ml-0.5" />}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
