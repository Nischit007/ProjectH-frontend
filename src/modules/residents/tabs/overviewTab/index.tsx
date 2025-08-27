import {
  AboutSection,
  ChartSection,
  HandoverNoteSection,
  ResidentInformationSection,
  RecentScreenSection,
  TaskSection,
  AlertSection,
} from './components';

export default function OverviewTab() {
  return (
    <div className="grid h-full grid-cols-[400px_auto] gap-4">
      {/* information section */}
      <ResidentInformationSection />
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <AboutSection />
          <RecentScreenSection />
          <TaskSection />
        </div>
        <div className="flex flex-col gap-4">
          <HandoverNoteSection />
          <AlertSection />
          <ChartSection />
        </div>
      </div>
    </div>
  );
}
