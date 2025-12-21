import Link from "next/link";
import {
    LayoutGrid,
    GraduationCap,
    Megaphone,
    ListTodo,
    MessageCircle,
    BarChart3,
    Users,
    CalendarDays,
    Activity,
    Settings
} from "lucide-react";

const navItems = [
    { icon: LayoutGrid, label: "Overview", href: "/", active: true },
    { icon: GraduationCap, label: "Education", href: "/" },
    { icon: Megaphone, label: "Marketing", href: "/" },
    { icon: ListTodo, label: "Tasks", href: "/" },
    { icon: MessageCircle, label: "Messages", href: "/" },
    { icon: BarChart3, label: "Analytics", href: "/" },
    { icon: Users, label: "Team", href: "/" },
    {},
    { icon: Users, label: "Team", href: "/" },
    { icon: CalendarDays, label: "Schedule", href: "/" },
    { icon: Activity, label: "Performance", href: "/" },
    {},
    { icon: Users, label: "Team", href: "/" },
    { icon: CalendarDays, label: "Schedule", href: "/" },
    { icon: Activity, label: "Performance", href: "/" },
];

export function Sidebar() {
    return (
        <aside className="hidden flex-col items-center md:flex">
            <nav className="flex flex-col gap-4 w-full items-center border-[1px] border-black rounded-xl py-[24px] px-[16px]">
                {navItems.map((item, index) => {
                    if (!item.href) return <div className="bg-[#141B341A] h-[1px] w-full"></div>;
                    return (
                        <Link
                            key={index}
                            href={item.href}
                            className={`group relative flex p-[10px] items-center justify-center rounded-lg transition-all hover:bg-[#5C8FF7] hover:text-white ${item.active
                                ? "bg-gradient-to-r from-[#5C8FF7] to-[#276AEE] text-white shadow-sm"
                                : "text-black"
                                }`}
                        >
                            <item.icon className="h-[18px] w-[18px]" />
                            <span className="sr-only">{item.label}</span>
                        </Link>
                    )
                })}
            </nav>
        </aside>
    );
}
