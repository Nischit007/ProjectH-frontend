import { Input } from 'antd';

import { MyButton, MyTag } from '@/components';
import { knowledgedata } from '@/utils/mock/knowledgebaseData';
import DocumentCategory from './DocumentCategory';
import TradingTopics from './TradingTopics';
import QuestionSection from './QuestionSection';
import { AppIcon } from '@/interfaces';

export default function KnowledgeBasePage() {
  return (
    <div className="w-full">
      <div className="relative h-[414px] w-full bg-[radial-gradient(circle,#fff,#f4f6fb,#e7eef6,#d7e7f0,#c6e0e7)] py-20">
        <div className="px-4 text-center">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold">Knowledge Base</h2>
            <p className="text-sm text-[#6c757d]">
              A premium web application with integrated knowledge base.
            </p>
            <div className="flex items-center justify-center">
              <MyTag
                options={[{ label: 'Getting Started', value: 'active' }]}
                styles={{
                  minWidth: 200,
                  minHeight: 40,
                  borderTopRightRadius: '0',
                  borderBottomRightRadius: '0',
                }}
                placeholder="Getting Started"
                value="active"
              />
              <div className="max-w-[200px]">
                <Input
                  placeholder="Enter the Keyword.."
                  style={{
                    minWidth: 50,
                    minHeight: 40,
                  }}
                />
              </div>
              <MyButton
                iconType={AppIcon.SEARCH}
                size="large"
                color="primary"
                name="Search"
                style={{
                  borderTopRightRadius: '3px',
                  borderBottomRightRadius: '3px',
                  borderTopLeftRadius: '0',
                  borderBottomLeftRadius: '0',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative -mt-28 px-4 pb-16">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6">
          {knowledgedata.map((item, key) => (
            <div
              key={key}
              className="flex flex-col gap-4 rounded-md bg-white p-6"
            >
              <div className="h-10 w-10">
                <img src={item.icon} alt={item.title} />
              </div>
              <span className="text-base font-semibold">{item.title}</span>
              <p className="text-text-secondary text-sm">{item.description}</p>
              <button className="cursor-pointer self-start text-sm">
                Learn more →
              </button>
            </div>
          ))}
        </div>
      </div>
      <DocumentCategory />
      <TradingTopics />
      <QuestionSection />
    </div>
  );
}
