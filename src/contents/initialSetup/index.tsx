import { Steps } from 'antd';
import { useState } from 'react';
import { useAuthorizationApi, useOptionApi } from '@/apiHooks';
import { MyButton, MyModal } from '@/components';

import { EditHome, PasswordChanage } from './tabs';

enum TabEnum {
  PASSWORD_CHANGE = 0,
  HOME_SETUP = 1,
}

export default function Index() {
  const {
    home: { list: homeList },
  } = useOptionApi();

  const isHomeSetup = homeList?.length > 0;
  const [activeTab, setActive] = useState<TabEnum>(TabEnum.PASSWORD_CHANGE);
  const { logoutHandler, getCurrentProfile } = useAuthorizationApi();
  const Tabs = [
    {
      title: 'Password Change',
    },
    {
      title: 'Setup Home',
      hide: isHomeSetup,
    },
  ];
  const nextStepHandler = () => {
    switch (activeTab) {
      case TabEnum.HOME_SETUP:
        getCurrentProfile();
        break;
      case TabEnum.PASSWORD_CHANGE:
        !isHomeSetup ? setActive(TabEnum.HOME_SETUP) : getCurrentProfile();
        break;
    }
  };

  const CurrentTab = () => {
    switch (activeTab) {
      case TabEnum.HOME_SETUP:
        return <EditHome onSuccess={nextStepHandler} />;
      case TabEnum.PASSWORD_CHANGE:
        return <PasswordChanage onSuccess={nextStepHandler} />;
    }
  };
  return (
    <MyModal
      mask
      headerRightChildren={
        <>
          <MyButton
            variant="outlined"
            name="Logout"
            size="middle"
            onClick={logoutHandler}
          />
        </>
      }
      width={600}
      centered
      title="Initial Setup"
    >
      <div className="flex flex-col gap-5">
        <Steps
          current={activeTab}
          size="small"
          items={Tabs?.filter((e) => !e?.hide)}
        />
        {CurrentTab()}
      </div>
    </MyModal>
  );
}
