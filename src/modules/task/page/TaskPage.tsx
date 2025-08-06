import { MyButton, PageLayout} from "@/components";
import { AppIconType } from "@/interfaces";

export default function TaskPage() {

    return(
        <PageLayout
             title={{
               moduleName: 'Task',
               pageName: 'List',
             }}
             rightChildren={
               <div>
                 <MyButton iconType={AppIconType.ADD} name="ADD TASK" />
               </div>
             }
           >
            <div>Task</div>
           </PageLayout>
    );
}

