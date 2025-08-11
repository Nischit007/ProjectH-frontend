import React from 'react';
import { Tabs, type TabsProps } from 'antd';
import { useNavigate } from 'react-router';

interface MyTabProps {
  tabBarExtraContent?: React.ReactNode;
  activeTab: string;
  setActiveTab?(value: string): void;
  tabs: TabsProps['items'];
  control?: 'state' | 'routing';
  size?: TabsProps['size'];
  isFullWidth?: boolean;
}
function MyTab({
  activeTab,
  tabs,
  tabBarExtraContent,
  setActiveTab,
  control = 'state',
  size,
  isFullWidth,
}: MyTabProps) {
  const navigate = useNavigate();
  return (
    <Tabs
      size={size || 'large'}
      type={'line'}
      tabBarExtraContent={tabBarExtraContent}
      activeKey={activeTab}
      className={isFullWidth ? 'full-width-tabs' : 'auto-width-tabs'}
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
