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
            <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-5 pb-0">
                <h1 className="section-title">Continue Where You Left off</h1>
                <Button>
                    View More
                </Button>
            </div>

            <div className="flex flex-wrap min-[960px]:flex-nowrap gap-3 overflow-x-hidden pl-5 pb-2 pr-5 md:pr-0">
                {courses.map((course, i) => (
                    <div
                        key={i}
                        className="group rounded-[21px] w-full md:w-fit bg-white/40 p-4 transition-all duration-300 hover:shadow-[0px_4px_15.7px_0px_#B2CCFF82] hover:bg-white"
                    >
                        <div className="relative aspect-video w-full h-[128px]">
                            <div className="w-full md:w-[240px] h-[128px] rounded-xl">
                                <Image
                                    src={course.image}
                                    width={240}
                                    height={128}
                                    alt={course.title}
                                    className="h-[128px] w-full md:w-[240px] object-cover transition-transform duration-500 group-hover:scale-105 rounded-xl"
                                />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Image src="/icons/play-2.png" alt="Play" className="h-[30px] w-[30px]" width={30} height={30} />
                            </div>
                        </div>
                        <div className="mt-4">
                            <h3 className="mb-[2px] line-clamp-2 text-[14px] font-medium text-[#141B34] min-h-[42px]">{course.title}</h3>
                            <div className="mb-3 h-[7px] w-full overflow-hidden rounded-full bg-[#C4D4FD]">
                                <div
                                    className="h-full rounded-full bg-linear-to-r from-[#7180DF] to-[#2C49FF]"
                                    style={{ width: `${course.progress}%` }}
                                ></div>
                            </div>
                            <div className="flex items-center justify-between text-[12px]">
                                <div className="flex items-center gap-1">
                                    <PointBadge type={course.progress === 100 ? "success" : course.progress > 0 ? "warning" : "success"} />
                                    <span className="text-[#141B34]/80">{course.progress}% Complete</span>
                                </div>
                                <div className="flex items-center gap-1 text-[#141B34]/80">
                                    <Image src="/icons/clander.svg" alt="Play" className="h-[14px] w-[14px]" width={14} height={15} />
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
