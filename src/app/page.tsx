import { HeroSection } from "@/components/dashboard/HeroSection";
import { CourseList } from "@/components/dashboard/CourseList";
import { Schedule } from "@/components/dashboard/Schedule";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { CoachFeedback } from "@/components/dashboard/CoachFeedback";
import Announcements from "@/components/dashboard/Announcements";
import { Leaderboard } from "@/components/dashboard/Leaderboard";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="space-y-4">
        <HeroSection />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 card">
            <CourseList />
            <Schedule />
          </div>
          <div className="space-y-4">
            <ActivityFeed />
            <CoachFeedback />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Announcements />
          <Leaderboard />
        </div>
      </div>
    </main>
  );
}
