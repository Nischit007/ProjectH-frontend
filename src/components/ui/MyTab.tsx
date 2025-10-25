import React, { useEffect } from 'react';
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
  tabPosition?: TabsProps['tabPosition'];
}
function MyTab({
  activeTab,
  tabs,
  tabBarExtraContent,
  setActiveTab,
  control = 'state',
  size,
  isFullWidth,
  tabPosition,
}: MyTabProps) {
  const navigate = useNavigate();
  useEffect(() => {
    const hasActiveTabInOptions = tabs?.some((e) => e.key == activeTab);
    if ((!activeTab || !hasActiveTabInOptions) && control !== 'routing') {
      typeof setActiveTab === 'function' && setActiveTab(tabs?.[0]?.key || '');
    }
  }, [tabs]);

  return (
    <Tabs
      size={size || 'large'}
      type={'line'}
      tabPosition={tabPosition || 'top'}
      tabBarExtraContent={tabBarExtraContent}
      activeKey={activeTab || undefined}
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
