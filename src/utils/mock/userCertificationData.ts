import { UserStatus, type ICertification } from "@/interfaces";


export const userCertification: Partial<ICertification>[] = [
 {   
certification: "CPR (level 2)",
status: UserStatus.ACTIVE,
issue_date: new Date("2023-01-01"),
expiry_date: new Date("2025-01-01"),
issued_by: "Red Cross",
 },

 {   
    certification: "Police Check ",
    status: UserStatus.ACTIVE,
    issue_date: new Date("2023-04-05"),
    expiry_date: new Date("2025-06-15"),
    issued_by: "NSW Police",
  },

]