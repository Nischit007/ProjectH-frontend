import { useState } from 'react';

import { MoreOptionMenu } from '@/components';
import {
  AppIcon,
  type AboutMeAssessmentForm,
  type CarePlan,
} from '@/interfaces';
import { getIconsHandler } from '@/utils';

export default function AboutSection({
  aboutDetails,
}: {
  aboutDetails: CarePlan<AboutMeAssessmentForm>;
}) {
  const details = aboutDetails?.forms?.data;

  const [openCard, setOpenCard] = useState('');

  const Details = {
    'About Me': {
      'A good day of me includes': details?.good_day_includes,
      'Morning - I start my day': details?.preferred_morning_routine,
      'Afternoon - I start my day': details?.preferred_afternoon_routine,
      'Evening - I start my day': details?.preferred_evening_routine,
      'Night - I end my day': details?.preferred_night_routine,
    },
    'Preference and Comfort': {
      'I am physically more comfortable when:': details?.physical_comfort,
      'I dislike': details?.dislikes,
      "When I'm feeling upset or uncomfortable, I might":
        details?.when_upset_or_uncomfortable,
      'What you can do to comfort me or put me at ease is':
        details?.how_to_comfort,
      'I am worried or frightened by': details?.worries_and_fears,
    },
    'History, Values and Relationship': {
      'My high points in life are': details?.high_points,
      'My low points in life are': details?.low_points,
      'Thinks that I am good at / best known for': details?.best_known_for,
      'What I believe and practice is': details?.beliefs_and_practices,
      'How I spent my time': details?.how_time_is_spent,
      'Where I grew up / lived': details?.where_lived,
      'Who I spent my time with': details?.who_spent_time_with,
      'Who knows me best are': details?.who_knows_me_best,
    },
  };
  return (
    <div className="overflow-hidden rounded-md bg-white">
      <div className="border-layout-border flex h-[50px] items-center justify-between border-b p-3 py-2">
        <span className="text-sm font-medium">About Resident</span>
        <MoreOptionMenu
          varient="text"
          size="small"
          menu={[
            {
              label: 'Edit',
              onClick: () => {},
            },
          ]}
        />
      </div>
      <div className="border-layout-border m-3 rounded-md border">
        {Object.entries(Details).map(([key, data], index) => {
          const isOpen = openCard === key;
          const isLastItem = index === Object.keys(Details).length - 1;
          const DownIcon = getIconsHandler(AppIcon.DOWN);

          return (
            <div key={key}>
              <div
                onClick={() => setOpenCard((e) => (e == key ? '' : key))}
                className={`border-layout-border flex cursor-pointer items-center justify-between ${isLastItem && !isOpen ? '' : 'border-b'} p-3 py-2`}
              >
                <span className="text-sm font-medium">{key}</span>
                <div className="text-text-secondary text-xs">
                  <DownIcon className={`${isOpen ? '' : '-rotate-90'} `} />
                </div>
              </div>
              {isOpen && (
                <div
                  className={`border-layout-border flex max-h-[20vh] flex-col gap-2 overflow-y-scroll ${isLastItem ? '' : 'border-b'} px-3 py-2`}
                >
                  {Object.entries(data).map(([key, value], index) => {
                    return (
                      <div className="flex flex-col text-sm" key={key}>
                        <span className="font-medium">
                          {index + 1}. {key}:
                        </span>
                        <div className="text-text-secondary col-span-2 flex flex-col overflow-clip text-ellipsis">
                          {value?.map((li, key) => {
                            return <span key={key}>- {li}</span>;
                          }) || 'N/A'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
