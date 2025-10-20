import { EmptyMessage } from '@/components';
import { CareplanCard, MyCareplanWrapper } from '../../components';
import type { AboutMeAssessmentForm, CarePlan } from '@/interfaces';

export default function AboutMeAssessment({
  data,
}: {
  data: CarePlan<AboutMeAssessmentForm>;
}) {
  const formData = data?.forms?.data;
  const comments = data?.comments;

  const Sections: {
    title: string;
    index: string;
    fields: ({ title: string; render: React.ReactElement } | false)[];
  }[] = [
    {
      title: 'Daily Life',
      index: 'daily-life',
      fields: [
        {
          title: 'A good day for me includes:',
          render: (
            <ol>
              {formData?.good_day_includes?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Morning – I start my day:',
          render: (
            <ol>
              {formData?.preferred_morning_routine?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Afternoon – I like to:',
          render: (
            <ol>
              {formData?.preferred_afternoon_routine?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Evening – I like to:',
          render: (
            <ol>
              {formData?.preferred_evening_routine?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Night – I end my day:',
          render: (
            <ol>
              {formData?.preferred_night_routine?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
      ],
    },
    {
      title: 'Preferences and Comfort',
      index: 'preferencesAndComfort',
      fields: [
        {
          title: 'I am physically more comfortable when:',
          render: (
            <ol>
              {formData?.physical_comfort?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'I dislike:',
          render: (
            <ol>
              {formData?.dislikes?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'When I’m feeling upset or uncomfortable, I might:',
          render: (
            <ol>
              {formData?.when_upset_or_uncomfortable?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'What you can do to comfort me or put me at ease is:',
          render: (
            <ol>
              {formData?.how_to_comfort?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'I am worried or frightened by:',
          render: (
            <ol>
              {formData?.worries_and_fears?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
      ],
    },
    {
      title: 'My high points in life are:',
      index: 'historyValuesRelationships',
      fields: [
        {
          title: 'I am physically more comfortable when:',
          render: (
            <ol>
              {formData?.high_points?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'My low points in life are:',
          render: (
            <ol>
              {formData?.low_points?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Things that I am good at / best known for:',
          render: (
            <ol>
              {formData?.best_known_for?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'What I believe and practice is:',
          render: (
            <ol>
              {formData?.beliefs_and_practices?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'How I spent my time:',
          render: (
            <ol>
              {formData?.how_time_is_spent?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Where I grew up / lived:',
          render: (
            <ol>
              {formData?.where_lived?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Who I spent my time with:',
          render: (
            <ol>
              {formData?.who_spent_time_with?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
        {
          title: 'Who knows me best are:',
          render: (
            <ol>
              {formData?.who_knows_me_best?.map((e, key) => (
                <li key={key}>{e}</li>
              ))}
            </ol>
          ),
        },
      ],
    },
  ];
  return (
    <MyCareplanWrapper
      lastUpdate={{
        date: data?.forms?.last_update,
        user: data?.forms?.conducted_by,
      }}
      title="Daily Life, Preferences & History"
    >
      {!formData ? (
        <EmptyMessage />
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {Sections.map((value, key) => {
            const thisSectionComments = comments?.filter(
              (e) => e?.type == value?.index
            );
            return (
              <div key={key}>
                <CareplanCard
                  carePlan={data}
                  comments={thisSectionComments}
                  index={value?.index}
                  title={value.title}
                >
                  <div className="flex flex-col gap-2">
                    {value?.fields?.map((field, key) => {
                      if (!field) return;
                      return (
                        <div key={key}>
                          <h4 className="text-text-primary text-sm font-medium">
                            {field?.title}
                          </h4>
                          <div className="text-sm font-light">
                            {field?.render}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CareplanCard>
              </div>
            );
          })}
        </div>
      )}
    </MyCareplanWrapper>
  );
}
