import React from 'react';
import { Tabs, type TabsProps } from 'antd';
import { useNavigate } from 'react-router';

interface MyTabProps {
  tabBarExtraContent?: React.ReactNode;
  activeTab: string;
  setActiveTab?(value: string): void;
  tabs: { label: string | React.ReactNode; key: string }[];
  control?: 'state' | 'routing';
  size?: TabsProps['size'];
}
function MyTab({
  activeTab,
  tabs,
  tabBarExtraContent,
  setActiveTab,
  control = 'state',
  size,
}: MyTabProps) {
  const navigate = useNavigate();
  return (
    <Tabs
      size={size || 'large'}
      type={'line'}
      tabBarExtraContent={tabBarExtraContent}
      activeKey={activeTab}
      onChange={(key) => {
        if (control == 'routing') {
          navigate(key);
        } else {
          typeof setActiveTab === 'function' && setActiveTab(key);
        }
      }}
      items={tabs?.map((e) => {
        return {
          ...e,
        };
      })}
    />
  );
}

export default MyTab;
