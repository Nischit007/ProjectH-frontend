import {
  DateFormatter,
  EntityCard,
  MoreOptionMenu,
  MyButton,
  MyTable,
} from '@/components';
import { AppIcon, type IFoodFluid, type ITableColumns } from '@/interfaces';
import { foodFluidRecords } from '@/utils/mock/foodFluidData';
import EditFoodFluid from './EditFoodFluid';
import {
  AmountItemLabels,
  BreakfastFoodItemLabels,
  LunchDinnerItemLabels,
  TeaItemLabels,
} from '@/utils';

export default function FoodFluidChart() {
  const TableColum: ITableColumns<IFoodFluid>[] = [
    {
      title: 'Date',
      render: (value, record) => {
        return <DateFormatter date={record?.date} />;
      },
    },

    {
      title: 'Breakfast',
      render: (value, record) => {
        return record.breakfast.map((food, index) => (
          <span key={index} className="whitespace-nowrap">
            {BreakfastFoodItemLabels[food.food_item]}-
            {AmountItemLabels[food.amount]}
          </span>
        ));
      },
    },

    {
      title: 'Morning Tea',
      render: (value, record) => {
        return record.morning_tea.map((food, index) => (
          <div key={index} className="whitespace-nowrap">
            {TeaItemLabels[food.food_item]}- {AmountItemLabels[food.amount]}
          </div>
        ));
      },
    },

    {
      title: 'Lunch',
      render: (value, record) => {
        return record.lunch.map((food, index) => (
          <div key={index} className="whitespace-nowrap">
            {LunchDinnerItemLabels[food.food_item]}-
            {AmountItemLabels[food.amount]}
          </div>
        ));
      },
    },

    {
      title: 'Afternoon Tea',
      render: (value, record) => {
        return record.afternoon_tea.map((food, index) => (
          <div key={index} className="whitespace-nowrap">
            {TeaItemLabels[food.food_item]}- {AmountItemLabels[food.amount]}
          </div>
        ));
      },
    },

    {
      title: 'Dinner',
      render: (value, record) => {
        return record.dinner.map((food, index) => (
          <div key={index} className="whitespace-nowrap">
            {LunchDinnerItemLabels[food.food_item]}-
            {AmountItemLabels[food.amount]}
          </div>
        ));
      },
    },

    {
      title: 'Supper',
      render: (value, record) => {
        return record.supper.map((food, index) => (
          <div key={index} className="whitespace-nowrap">
            {TeaItemLabels[food.food_item]}- {AmountItemLabels[food.amount]}
          </div>
        ));
      },
    },

    {
      title: 'Staff Name',
      render: (value, record) => {
        return (
          <EntityCard
            config={{
              hideProfile: true,
            }}
            description={record?.user.designation}
            fullName={record?.user.full_name}
          />
        );
      },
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
    <div className="h-full rounded-md bg-white p-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-end">
          {/* <span className="text-base font-medium">Records</span>  */}
          <EditFoodFluid />
        </div>
        <div className="overflow-x-scroll">
          <MyTable data={foodFluidRecords} columns={TableColum} />
        </div>
      </div>
    </div>
  );
}
