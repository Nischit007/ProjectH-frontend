import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';

export default function DocumentCategory() {
  const categoryData = [
    {
      title: 'Getting Started',
      icon: '	https://duralux-react-dashboard.vercel.app/images/icons/line-icon/safe.png',
      topics: [
        'Getting Started',
        'Adding End Users',
        'Integration Applications',
        'Integration Video Tutorials',
        'Step by Step Intigrations Guide',
      ],
    },
    {
      title: 'User Shortwave',
      icon: '	https://duralux-react-dashboard.vercel.app/images/icons/line-icon/safe.png',
      topics: [
        'Getting Started',
        'Adding End Users',
        'Integration Applications',
        'Integration Video Tutorials',
        'Step by Step Intigrations Guide',
      ],
    },
    {
      title: 'Settings & Preferences',
      icon: '	https://duralux-react-dashboard.vercel.app/images/icons/line-icon/safe.png',
      topics: [
        'Getting Started',
        'Adding End Users',
        'Integration Applications',
        'Integration Video Tutorials',
        'Step by Step Intigrations Guide',
      ],
    },
    {
      title: 'Terms & Billing',
      icon: '	https://duralux-react-dashboard.vercel.app/images/icons/line-icon/safe.png',
      topics: [
        'Getting Started',
        'Adding End Users',
        'Integration Applications',
        'Integration Video Tutorials',
        'Step by Step Intigrations Guide',
      ],
    },
    {
      title: 'Integrations',
      icon: '	https://duralux-react-dashboard.vercel.app/images/icons/line-icon/safe.png',
      topics: [
        'Getting Started',
        'Adding End Users',
        'Integration Applications',
        'Integration Video Tutorials',
        'Step by Step Intigrations Guide',
      ],
    },
    {
      title: 'Troubleshooting',
      icon: '	https://duralux-react-dashboard.vercel.app/images/icons/line-icon/safe.png',
      topics: [
        'Getting Started',
        'Adding End Users',
        'Integration Applications',
        'Integration Video Tutorials',
        'Step by Step Intigrations Guide',
      ],
    },
  ];
  const FileIcon = getIconsHandler(AppIcon.FILECOVER);

  return (
    <div>
      <div className="flex flex-col gap-5 pb-20">
        <div className="flex flex-col gap-4 text-center">
          <h2 className="text-xl font-bold">Document Category</h2>
          <div className="mx-auto w-3/4">
            <p className="text-text-secondary text-center text-sm">
              A Document Category is a way of organizing documents into logical
              groups based on their purpose, content, or type. It helps in
              classifying, storing, and retrieving documents easily within a
              system.
            </p>
          </div>
        </div>
        <div>
          <div className="mx-auto grid max-w-6xl grid-cols-3 gap-5">
            {categoryData.map((item, key) => (
              <div key={key} className="rounded-md bg-white p-6">
                <div className="">
                  <div className="flex gap-4">
                    <div className="h-10 rounded-md border border-[#E5E7EB] p-2">
                      <div className="h-5 w-5">
                        <img
                          src={item.icon}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col gap-2">
                        <span className="text-base font-semibold">
                          {item.title}
                        </span>
                        <h3 className="text-text-secondary text-xs font-semibold uppercase">
                          6 TOPICS CATEGORY
                        </h3>
                      </div>
                      <div className="flex flex-col gap-3">
                        {item.topics.map((topic, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <FileIcon />
                            <span className="text-sm">{topic}</span>
                          </div>
                        ))}
                      </div>
                      <button className="cursor-pointer self-start text-sm">
                        More Topics →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
