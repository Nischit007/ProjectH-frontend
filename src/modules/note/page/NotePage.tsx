import { PiPaperPlaneTiltLight } from "react-icons/pi";
import { SlStar } from "react-icons/sl";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { Formik, Form } from "formik";

import { MyButton, MyInput } from '@/components';
import { PageLayout } from '@/components/layouts';
import { AppIconType } from '@/interfaces';
import { notes } from '@/utils/mock/noteData';

export default function NotePage() {
  return (
    <PageLayout
      title={{
        moduleName: 'Note',
        pageName: 'List',
      }}
      rightChildren={
        <div>
          <MyButton iconType={AppIconType.ADD} name="ADD NOTE" />
        </div>
      }
    >
      <div className='md:px-4 px-2'>
        {notes.map((item, index) => (
          <div 
            key={item.id} 
            className='max-w-full w-full h-auto border-0 rounded-xl shadow-sm bg-white mb-4 px-4 py-4 '
          >
         
            <div className="flex justify-between items-center">
              <div className='flex items-center gap-2'>
                <div className='image-resident'>
                {item.image && (
                  <img 
                    src={item?.image} 
                    alt={item?.full_name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                )}
                </div>
                <h3 className="text-sm font-bold truncate max-w-[120px]">{item?.full_name}</h3>
              </div>
              <div className='border border-gray-200 rounded-sm p-1'>
                <h3 className="text-sm font-bold truncate">{item?.category}</h3>
              </div>
            </div>

         
            <div className="mt-3">
              <p className="text-sm text-justify break-words">{item?.description}</p>
            </div>

       
            <div className="mt-3">
              <div className="flex justify-between items-center">
                <div>
                  <span className="flex items-center gap-x-3 cursor-pointer">
                    <PiPaperPlaneTiltLight size={14} />
                    <span className="text-sm font-light">comment</span>
                    <SlStar size={14} />
                    <PiDotsThreeOutlineFill size={14} />
                  </span>
                </div>
                <div className="text-sm font-bold">
                  Written by: {item?.written_name} on {item?.writtenAt}
                </div>
              </div>

          
                <div className="mt-2 flex items-center gap-x-2">
                <Formik
                  initialValues={{ comment: '' }}
                  onSubmit={(values) => {
                    console.log('Comment submitted:', values.comment);
                  }}
                >
                  <Form className="flex-1  min-w-0">
                    <MyInput
                      name="comment"
                      inputType="text"
                      placeholder="Write a Comment..."
                      className="w-full max-w-full"
                    />
                  </Form>
                </Formik>

                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer">
                 <PiPaperPlaneTiltLight size={14} className="shrink-0" />
                </div>
              </div>  

          
              <div className="mt-2 px-2">
                <h3 className="font-bold text-sm">Comments</h3>
                <div className="mt-3">
                <p className="text-sm text-justify break-words">{item?.comment}</p>
                </div>
              </div> 
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}