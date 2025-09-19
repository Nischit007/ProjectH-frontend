import { MoreOptionMenu } from '@/components';
import { AppIcon, type AboutMeAssessmentForm } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import React, { useState } from 'react';

export default function AboutSection() {
  const sampleAboutMeAssessmentForm: AboutMeAssessmentForm = {
    date: new Date(),
    good_day_includes: [
      'Spending time with family',
      'Enjoying a cup of tea or coffee',
      'Going for a walk or fresh air',
    ],
    preferred_morning_routine: [
      'Having a cup of tea or coffee',
      'Reading the newspaper or watching morning news',
      'Personal care (shower, grooming, getting dressed)',
    ],
    preferred_afternoon_routine: [
      'Spend time with family or visitors',
      'Enjoy afternoon tea or coffee',
      'Engage in hobbies (knitting, puzzles, crafts)',
    ],
    preferred_evening_routine: [
      'Enjoy a light meal or dinner',
      'Watch TV or listen to music',
      'Prefer quiet, calm, and minimal disturbances',
    ],
    preferred_night_routine: [
      'Having a warm drink (e.g., tea, milk)',
      'Quiet reading or relaxation',
      'Going to bed at a regular preferred time',
    ],

    physical_comfort: [
      'Sitting in a comfortable chair',
      'Being kept warm with blankets or heating',
      'Sitting outdoors or in natural light',
    ],
    dislikes: [
      'Loud noises',
      'Strong smells (e.g., perfumes, cleaning products)',
      'Being rushed',
    ],
    when_upset_or_uncomfortable: [
      'Withdraw or become quiet',
      'Request to be left alone',
      'Show signs of agitation (e.g., restlessness, pacing)',
    ],
    how_to_comfort: [
      'Speak to me calmly and gently',
      'Play my favourite music or calming sounds',
      'Provide a warm drink or snack',
    ],
    worries_and_fears: [
      'Being left alone for long periods',
      'Medical procedures or equipment',
      'Changes in routine or environment',
    ],

    high_points: [
      'Getting married or having a life partner',
      'Having children or grandchildren',
      'Travelling and seeing new places',
    ],
    low_points: [
      'Losing a loved one (family, partner, friend)',
      'Experiencing serious illness or injury',
      'Feeling lonely or isolated at times',
    ],
    best_known_for: [
      'Cooking or baking',
      'Being a good listener or giving advice',
      'Sharing stories, humour, or wisdom',
    ],
    beliefs_and_practices: [
      'My faith or religion is important to me',
      'I value kindness and treating others with respect',
      'I practice gratitude and positive thinking',
    ],
    how_time_is_spent: [
      'Raising my family and caring for loved ones',
      'Gardening, cooking, or home-making',
      'Socializing with friends, attending clubs, or church groups',
    ],
    where_lived: ['In the city', 'Near the coast or by the sea'],
    who_spent_time_with: [
      'My partner or spouse',
      'My children and grandchildren',
      'Close friends or Neighbors',
    ],
    who_knows_me_best: [
      'My partner or spouse',
      'My children',
      'A close friend or lifelong friend',
    ],
  };
  const [openCard, setOpenCard] = useState('');

  const Details = {
    'About Me': {
      'A good day of me includes':
        sampleAboutMeAssessmentForm?.good_day_includes,
      'Morning - I start my day':
        sampleAboutMeAssessmentForm?.preferred_morning_routine,
      'Afternoon - I start my day':
        sampleAboutMeAssessmentForm?.preferred_afternoon_routine,
      'Evening - I start my day':
        sampleAboutMeAssessmentForm?.preferred_evening_routine,
      'Night - I end my day':
        sampleAboutMeAssessmentForm?.preferred_night_routine,
    },
    'Preference and Comfort': {
      'I am physically more comfortable when:':
        sampleAboutMeAssessmentForm?.physical_comfort,
      'I dislike': sampleAboutMeAssessmentForm?.dislikes,
      "When I'm feeling upset or uncomfortable, I might":
        sampleAboutMeAssessmentForm?.when_upset_or_uncomfortable,
      'What you can do to comfort me or put me at ease is':
        sampleAboutMeAssessmentForm?.how_to_comfort,
      'I am worried or frightened by':
        sampleAboutMeAssessmentForm?.worries_and_fears,
    },
    'History, Values and Relationship': {
      'My high points in life are': sampleAboutMeAssessmentForm?.high_points,
      'My low points in life are': sampleAboutMeAssessmentForm?.low_points,
      'Thinks that I am good at / best known for':
        sampleAboutMeAssessmentForm?.best_known_for,
      'What I believe and practice is':
        sampleAboutMeAssessmentForm?.beliefs_and_practices,
      'How I spent my time': sampleAboutMeAssessmentForm?.how_time_is_spent,
      'Where I grew up / lived': sampleAboutMeAssessmentForm?.where_lived,
      'Who I spent my time with':
        sampleAboutMeAssessmentForm?.who_spent_time_with,
      'Who knows me best are': sampleAboutMeAssessmentForm?.who_knows_me_best,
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
