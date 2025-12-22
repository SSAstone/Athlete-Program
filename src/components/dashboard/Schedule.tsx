import { Calendar, Clock, Play, Upload } from "lucide-react";
import Button from "../ui/button";
import { PointBadge } from "../ui/point";
import Image from "next/image";

const days = [
    { day: 'Sun', date: '3/11' },
    { day: 'Mon', date: '3/12' },
    { day: 'Tue', date: '3/13' },
    { day: 'Wed', date: '3/14' },
    { day: 'Thu', date: '3/15', active: true },
    { day: 'Fri', date: '3/16', hasTask: true },
    { day: 'Sat', date: '3/17' },
];

const tasks = [
    {
        id: 1,
        title: "Linebacker Drills",
        badge: { text: "Video Submission Required", type: "info" },
        team: { name: "Hawaii Trench Warriors", color: "blue" },
        status: { type: "due", text: "Due Today" },
        action: { label: "Upload", icon: "upload", variant: "primary" },
    },
    {
        id: 2,
        title: "University Of Oregon Virtual Camp",
        badge: { text: "Live", type: "live" },
        team: { name: "Hawaii Trench Warriors", color: "orange" },
        status: { type: "time", text: "5:30 pm" },
        action: { label: "Remind Me", icon: "clock", variant: "primary" },
    },
    {
        id: 3,
        title: "QB Fundamentals",
        team: { name: "Hawaii Trench Warriors", color: "blue" },
        status: { type: "complete", text: "Complete" },
        action: { label: "Done", variant: "disabled" },
    },
    {
        id: 4,
        title: "Practice Reading Offense Quiz",
        team: { name: "Hawaii Trench Warriors", color: "blue" },
        status: { type: "countdown", text: "3 days left" },
        action: { label: "Start", icon: "play", variant: "primary" },
    },
]

export function Schedule() {

    return (
        <div className="card m-5 mt-0">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="section-title">Todays tasks</h2>
                <Button>
                    View Entire Schedule
                </Button>
            </div>

            <div className="mb-5 flex gap-2">
                {days.map((item) => (
                    <button
                        key={item.date}
                        className={`flex relative flex-1 flex-col hover:bg-white items-center group overflow-hidden rounded-xl bg-white/40 p-4 transition-all duration-300 hover:shadow-[0px_4px_15.7px_0px_#B2CCFF82] ${item.active ? 'bg-white shadow-[0px_4px_15.7px_0px_#B2CCFF82]' : ''}`}
                    >
                        <span className="text-lg text-[#141B34]">{item.day}</span>
                        <span className="mt-0.5 text-xs text-[#141B34]/80">{item.date}</span>
                        {item.active && <div className="mt-2 rounded-full" style={{
                            borderRadius: '32px',
                            borderTop: '0.5px solid #68B0EA',
                            backgroundColor: '#fffff',
                            background: 'linear-gradient(177deg, #5C8FF7 10.06%, #276AEE 62.94%)',
                            boxShadow: '0 2px 4px 0 rgba(39, 106, 238, 0.60)',
                            position: 'absolute',
                            right: '17.715px',
                            top: '10px',
                            width: '6px',
                            height: '6px',
                            aspectRatio: '1/1'
                        }}></div>}
                        {item.hasTask && !item.active && <div className="rounded-full" style={{
                            width: '6px',
                            height: '6px',
                            aspectRatio: '1/1',
                            position: 'absolute',
                            right: '13.858px',
                            top: '9px',
                            borderRadius: '4px',
                            borderTop: '1px solid #EAB468',
                            background: 'linear-gradient(177deg, #F7E75C 10.06%, #CC7B1F 62.94%)',
                            boxShadow: '0 2px 4px 0 #EAB468'
                        }}></div>}
                    </button>
                ))}
            </div>

            <div className="space-y-3">
                {tasks.map((task) => (
                    <div key={task.id} className="grid grid-cols-3 items-center justify-between rounded-xl hover:bg-white/40 px-5 py-4">
                        <div className="col-span-2 flex items-center gap-4">
                            <div className="flex flex-col gap-1.5">
                                <div className="flex items-center gap-2">
                                    <span className="text-[14px] font-medium text-[#141B34]">{task.title}</span>
                                    <div className="text-[8px] font-medium">
                                        {task?.badge?.type === "live" ? <div className="flex items-center gap-1 bg-white text-red-600 py-[3.5px] px-3 rounded-full">
                                            <div className="bg-[#FF5151] rounded-[1.5px] h-1.5 w-1.5"></div>
                                            <p className="">
                                                {task?.badge?.text}
                                            </p>
                                        </div> : task?.badge?.text ? <p className="py-[3.5px] px-3 rounded-full bg-[#0000001A]">
                                            {task?.badge?.text}
                                        </p> : null}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-[#141B34]/80">
                                    <PointBadge type={task.status.type === "complete" ? "success" : task.status.type === "time" ? "warning" : "success"} />
                                    <p className="text-[12px]">{task.team.name}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-1 flex justify-between items-center gap-4">
                            <div
                                className={`flex items-center gap-2 text-sm ${task.status.type === "complete" ? "text-green-600" : "text-gray-600"
                                    }`}
                            >
                                {task.status.type === "due" && <Calendar className="h-4 w-4" />}
                                {task.status.type === "time" && <Clock className="h-4 w-4" />}
                                {task.status.type === "countdown" && <Calendar className="h-4 w-4" />}
                                {task.status.type === "complete" && (
                                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                )}
                                <p className="text-[12px]">{task.status.text}</p>
                            </div>
                            <Button
                                className={`flex items-center border-0 gap-2 ${task.status.type === "complete" ? "from-[#DDDDDD] to-[#919893]" : ""}`}
                                style={task.status.type === "complete" ? {
                                    borderImageSource: 'linear-gradient(90deg, #CACACA 13.08%, #D8D8D8 48.25%, #CACACA 86.05%)',
                                } : undefined}
                            >
                                {task.action.icon === "upload" && <Upload className="h-4 w-4" />}
                                {task.action.icon === "clock" && (
                                    <Image src="/icons/notification.png" alt="Play" className="h-[16px] w-[16px]" width={16} height={16} />
                                )}
                                {task.action.icon === "play" && <Play className="h-3.5 w-3.5 fill-white" />}
                                {task.action.label}
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
