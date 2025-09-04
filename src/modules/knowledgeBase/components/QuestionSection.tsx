import { knowledgeBaseData } from '@/utils/mock/knowledgeBaseData';

export default function QuestionSection() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-4 pb-20">
      <h2 className="text-xl font-bold">Still Have a Question?</h2>
      <div className="mx-auto w-3/4">
        <p className="text-text-secondary text-center text-sm">
          "Can’t find the information you’re looking for? Don’t worry — we’re
          always here to help. Our team is ready to answer your questions, guide
          you through the process, and make sure you get the support you need.
          Reach out to us anytime, and we’ll get back to you as quickly as
          possible."
        </p>
      </div>
      <div className="grid max-w-6xl grid-cols-3 gap-5 text-center">
        {knowledgeBaseData.questionSection.map((item, key) => (
          <div key={key} className="rounded-md bg-white p-5">
            <div className="flex flex-col gap-5 rounded-lg border border-[#E5E7EB] px-20 py-5">
              <div className="flex justify-center">
                <div className="flex h-10 w-10 items-center justify-center">
                  <img
                    src={item.image}
                    className="h-full w-full object-contain"
                    alt={item.contact}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-base font-medium">{item.contact}</span>
                <span className="text-text-secondary text-xs font-light">
                  {item.way}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
