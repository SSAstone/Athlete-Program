import { Search, Bell, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export function Topbar() {
    return (
        <header>
            <div className="flex items-center w-full">
                <div className="mx-[18px]">
                    <Image src="/icons/Asset.png" className="w-8 h-6" alt="Logo" width={100} height={100} />
                </div>
                <div className="flex h-16 md:h-20 items-center justify-between px-4 md:px-8 bg-none w-full">
                    <div className="hidden lg:block">
                        <h1 className="text-xl font-bold text-slate-900">Welcome Back, Mark</h1>
                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                            <span>Overview</span>
                            <span>/</span>
                            <span className="font-semibold text-slate-900">Athlete Program Dashboard</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-6 ml-auto lg:ml-0">
                        <div className="relative hidden md:block w-96 bg-[#FFFFFF4D]">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                className="h-12 w-full border-none pl-10 bg-[#FFFFFF4D] text-sm placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-blue-200"
                                placeholder="Search"
                            />
                        </div>

                        {/* Mobile Search Icon */}
                        <button className="flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-slate-100/50 text-slate-600 hover:bg-slate-200 transition-colors">
                            <Search className="h-5 w-5" />
                        </button>

                        <div className="flex items-center gap-2 md:gap-3">
                            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                                <MessageSquare className="h-5 w-5" />
                            </button>
                            <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-slate-100" />
                            </button>
                            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm bg-slate-200">
                                {/* Fallback avatar */}
                                <div className="h-full w-full flex items-center justify-center bg-blue-600 text-white font-bold">
                                    M
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </header>
    );
}
