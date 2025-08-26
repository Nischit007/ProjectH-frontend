import {
  AboutSection,
  ChartSection,
  HandoverNoteSection,
  ResidentInformationSection,
  RecentScreenSection,
  TaskSection,
} from './components';

export default function OverviewTab() {
  return (
    <div className="grid h-full grid-cols-[400px_auto] gap-4">
      {/* information section */}
      <ResidentInformationSection />
      <div className="bg-white">
        <div>
          <AboutSection />
          <RecentScreenSection />
          <TaskSection />
        </div>
        <div>
          <HandoverNoteSection />
          <ChartSection />
        </div>
      </div>
    </div>
  );
}
