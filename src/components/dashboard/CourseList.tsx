import { Play, Calendar } from "lucide-react";
import Image from "next/image";
import Button from "../ui/button";
import { PointBadge } from "../ui/point";

const courses = [
    {
        title: "Review Approach Feedback",
        progress: 70,
        dueDate: "Due Today",
        image: "/images/Continue.png",
        completed: false
    },
    {
        title: "Review Ghost Rush Technique feedback",
        progress: 0,
        dueDate: "Due Tomorrow",
        image: "/images/Continue.png",
        completed: false
    },
    {
        title: "Film Breakdown: Elite Pass Rush",
        progress: 70,
        dueDate: "Due Today",
        image: "/images/Continue.png",
        completed: false
    }
];

export function CourseList() {
    return (
        <div className="">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="section-title">Continue Where You Left off</h1>
                <Button>
                    View More
                </Button>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
                {courses.map((course, i) => (
                    <div
                        key={i}
                        className="group overflow-hidden rounded-[21px] bg-white/40 p-4 transition-all duration-300 hover:shadow-[0px_4px_15.7px_0px_#B2CCFF82] hover:bg-white"
                    >
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl h-[128px]">
                            <Image
                                src={course.image}
                                width={500}
                                height={128}
                                alt={course.title}
                                className="h-[128px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 cursor-pointer">
                                    <Play className="ml-1 h-6 w-6 fill-slate-800 text-slate-800" />
                                </div>
                            </div>
                        </div>
                        <div className="mt-4">
                            <h3 className="mb-3 text-[14px] font-medium text-[#141B34]">{course.title}</h3>
                            <div className="mb-3 h-[7px] w-full overflow-hidden rounded-full bg-[#C4D4FD]">
                                <div
                                    className="h-full rounded-full bg-linear-to-r from-[#7180DF] to-[#2C49FF]"
                                    style={{ width: `${course.progress}%` }}
                                ></div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-1">
                                    <PointBadge type={course.progress === 100 ? "success" : course.progress > 0 ? "warning" : "success"} />
                                    <span className="text-[#141B34]/80">{course.progress}% Complete</span>
                                </div>
                                <div className="flex items-center gap-1 text-[#141B34]/80">
                                    <Calendar className="h-4 w-4" />
                                    <span>{course.dueDate}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
