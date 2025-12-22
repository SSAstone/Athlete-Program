import { Search, Bell, MessageCircleMore } from "lucide-react";
import Image from "next/image";

export function Topbar() {
    return (
        <header>
            <div className="flex items-center w-full pb-1">
                <div className="mx-[18px]">
                    <Image src="/icons/Asset.png" className="w-8 h-6" alt="Logo" width={100} height={100} />
                </div>
                <div className="flex h-16 md:h-22 items-center justify-between px-4 md:px-8 bg-none w-full">
                    <div className="hidden lg:block">
                        <h1 className="text-[16px] font-medium text-black tracking-[-0.48px] capitalize">Welcome Back, Mark</h1>
                        <div className="flex items-center gap-2 text-[16px] font-medium text-black leading-[20px] text-center mb-1 mt-[3px]">
                            <span className="text-[#00000066]">Overview</span>
                            <span>/</span>
                            <span>Athlete Program Dashboard</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-6 ml-auto lg:ml-0">
                        <div className="relative hidden md:block w-96">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search" className="h-16 w-full border-none pl-10 card rounded-[0px] outline-0 text-sm placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-blue-200" />
                        </div>

                        <div className="w-px h-[28px] bg-[#00000021]"></div>

                        <button className="flex md:hidden h-10 w-10 aspect-square items-center justify-center rounded-full bg-white/30 backdrop-blur-md border border-white/20 text-slate-600 hover:bg-white/40 transition-all">
                            <Search className="h-5 w-5" />
                        </button>

                        <div className="flex items-center gap-2 md:gap-3">
                            <button className="relative flex h-10 w-10 aspect-square p-[10px] items-center justify-center gap-2.5 rounded-full bg-white/30 backdrop-blur-md border border-white/40 text-slate-600 hover:bg-white/40 transition-all">
                                <MessageCircleMore className="h-5 w-5" />
                                <span className="absolute top-[10px] right-[10px] h-2 w-2 rounded-full bg-slate-400 border border-white/50" />
                            </button>
                            <button className="flex h-10 w-10 aspect-square items-center justify-center rounded-full bg-white/30 backdrop-blur-md border border-white/40 text-slate-600 hover:bg-white/40 transition-all">
                                <div className="relative">
                                    <Bell className="h-5 w-5" />
                                    <span className="absolute top-0 right-0 flex h-[10px] w-[10px] items-center justify-center rounded-full bg-[#FF0032] text-[6px] font-medium text-white border-white/20">
                                        6
                                    </span>
                                </div>
                            </button>
                            <div className="h-10 w-10 relative z-50">
                                <Image src="/images/image.png" className="w-10 h-10 rounded-full" alt="Logo" width={200} height={200} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </header>
    );
}
