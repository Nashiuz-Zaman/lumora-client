import type { ICustomerProfile } from "@/entities/customer";
import type { TImage } from "@/shared/lib";

export type TBasicInfoFormValues = {
  name: ICustomerProfile["name"];
  email: ICustomerProfile["email"];
  phone: ICustomerProfile["phone"];
  image: TImage;
};
