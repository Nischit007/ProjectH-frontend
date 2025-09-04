import { useState } from 'react';

import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import { knowledgeBaseData } from '@/utils/mock/knowledgeBaseData';

export default function TradingTopics() {
  const [openCard, setOpenCard] = useState<number | null>(null);

  const DownIcon = getIconsHandler(AppIcon.DOWN);
  const FileIcon = getIconsHandler(AppIcon.FILE);

  const toggleCard = (index: number) => {
    setOpenCard(openCard === index ? null : index);
  };

  return (
    <div className="flex flex-col items-center gap-4 px-4 pb-20 text-center">
      <h2 className="text-xl font-bold">Trading Topics</h2>
      <div className="mx-auto w-3/4">
        <p className="text-text-secondary text-center text-sm">
          Explore our comprehensive trading education resources organized by
          topic. Each category contains detailed guides to help you become a
          better trader.
        </p>
      </div>

      <div className="grid max-w-6xl grid-cols-2 gap-2">
        {knowledgeBaseData?.tradingTopics.map((topic, index) => (
          <div
            key={index}
            className={`overflow-hidden rounded-md ${
              openCard === index ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div
              onClick={() => toggleCard(index)}
              className="flex cursor-pointer items-center justify-between gap-10 rounded-md bg-white px-6 py-4"
            >
              <div className="flex items-center gap-4">
                <div className="text-text-secondary rounded-lg text-xl">
                  <FileIcon />
                </div>
                <div className="text-left">
                  <h3 className="text-base font-medium">{topic.title}</h3>
                </div>
              </div>
              <div
                className={`transition-transform duration-300 ${openCard === index ? 'rotate-0' : '-rotate-90'}`}
              >
                <DownIcon className="text-text-secondary" />
              </div>
            </div>

            {openCard === index && (
              <div className="bg-white px-6 pb-6">
                <div className="border-t border-gray-100 pt-4">
                  <h4 className="mb-3 text-left font-medium text-gray-700">
                    Topics covered:
                  </h4>
                  <ul className="space-y-2">
                    {topic.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <FileIcon className="mt-1 flex-shrink-0 text-blue-400" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
