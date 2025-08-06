import { MyButton, PageLayout} from "@/components";
import { AppIcon } from "@/interfaces";

export default function TaskPage() {

    return(
        <PageLayout
             title={{
               moduleName: 'Task',
               pageName: 'List',
             }}
             rightChildren={
               <div>
                 <MyButton iconType={AppIcon.ADD} name="ADD TASK" />
               </div>
             }
           >
            <div>Task</div>
           </PageLayout>
    );
}

