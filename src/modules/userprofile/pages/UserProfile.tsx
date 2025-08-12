import UserProfileMenu from "@/components/ui/UserProfileMenu";
import { AppIcon } from "@/interfaces";
import { getIconsHandler } from "@/utils";
import { userprofile } from '@/utils/mock/userData';



export default function UserProfile() {

  const Setting = getIconsHandler(AppIcon.SETTING);
  const Logout = getIconsHandler(AppIcon.LOGOUT);

  const profileMenuItems = [
    { label: (
      <span className="flex items-center gap-2 text-sm">
        <Setting size={16} />
        Account Settings
      </span>
    ), onClick: () => console.log("Settings clicked") },
    { label: (
      <span className="flex items-center gap-2 text-sm">
        <Logout size={16} />
        Logout
      </span>
    ), onClick: () => console.log("Logout clicked") },
  ];

  return (
    <div className="flex items-center gap-4">
      {userprofile.map((item, index) => (
        <UserProfileMenu
          key={index}
          name={item?.user.full_name || ""}
          email={item?.user.email || ""}
          designation={item?.user.designation || ""}
          profile={item?.user.photo || "/default-avatar.png"}
          menu={profileMenuItems}
        />
      ))}
    </div>
  );
}
