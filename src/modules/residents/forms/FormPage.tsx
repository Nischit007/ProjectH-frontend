import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IFormSummary, type ITableColumns } from '@/interfaces';
import { allForms } from '@/utils/mock/formSummaryData';
import FormCreatePage from './FormCreatePage';

export default function FormPage() {
  const TableColum: ITableColumns<IFormSummary>[] = [
    {
      title: 'Category',
      render: (value, record) => record.form_title,
    },

    {
      title: 'Conducted By',
      render: (value, record) => (
        <EntityCard
          config={{ hideProfile: true }}
          description={record.conducted_by.designation}
          fullName={record.conducted_by.full_name}
        />
      ),
    },

    {
      title: 'Conducted On',
      render: (value, record) => (
        <DateFormatter date={record.conducted_date} showTime />
      ),
    },
    {
      title: 'Last Update',
      render: (value, record) => (
        <DateFormatter date={record.last_update} showTime />
      ),
    },

    {
      title: 'Actions',
      render: () => {
        return (
          <div className="flex items-center gap-2">
            <MyButton
              iconType={AppIcon.EYE}
              isRounded
              variant="outlined"
              size="middle"
            />
            <MoreOptionMenu
              menu={[
                {
                  label: 'Update',
                  onClick: () => {},
                },
                {
                  label: 'Archive',
                  onClick: () => {},
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <div className="h-full rounded-md bg-white p-2">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          <FormCreatePage />
        </div>
        <div className="">
          <MyTable data={allForms} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
