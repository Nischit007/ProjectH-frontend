import EntityImage from './EntityImage';

interface IEntityCard {
  fullName?: string;
  subTitle?: string;
  description?: string;
  profile?: string;
  config?: {
    hideProfile?: boolean;
  };
}
export default function EntityCard({
  fullName,
  description,
  subTitle,
  config,
  profile,
}: IEntityCard) {
  return (
    <div className="flex items-center gap-3">
      {!config?.hideProfile && (
        <EntityImage fullName={fullName} profile={profile} size="small" />
      )}
      <div className="flex flex-col">
        {subTitle && (
          <span className="text-text-secondary text-xs">{subTitle}</span>
        )}
        <span className="text-text-primary text-sm font-medium whitespace-nowrap">
          {fullName}
        </span>
        {description && (
          <span className="text-text-secondary text-xs whitespace-nowrap">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
