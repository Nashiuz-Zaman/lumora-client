import type { ICustomerProfile } from "@/entities/customer";
import type { TImage } from "@/shared";

export type TBasicInfoFormValues = {
  name: ICustomerProfile["name"];
  email: ICustomerProfile["email"];
  phone: ICustomerProfile["phone"];
  image: TImage;
};
