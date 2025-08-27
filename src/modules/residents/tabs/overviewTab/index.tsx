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
    <div className="hide-scrollbar grid h-full grid-cols-[400px_auto] gap-4 overflow-scroll">
      {/* information section */}
      <ResidentInformationSection />
      <div className="hide-scrollbar grid grid-cols-2 gap-4 overflow-scroll">
        <div className="flex flex-col gap-4">
          <AboutSection />
          <AlertSection />
          <RecentScreenSection />
        </div>
        <div className="flex flex-col gap-4">
          <HandoverNoteSection />
          <ChartSection />
          <TaskSection />
        </div>
      </div>
    </div>
  );
}
