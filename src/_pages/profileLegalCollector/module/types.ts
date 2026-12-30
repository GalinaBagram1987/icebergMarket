import { ProviderUserType, PublicProducerResponse } from '@/shared/api/apiMethods/usersService/types';

export type ProfileLegalCollectorProps = {
  userData: ProviderUserType;
  pubProducerData: PublicProducerResponse;
};

// GET /api/v1/users/get-user
// export type ProviderUserType = {
//   id: string;
//   name: string;
//   email: string;
//   image: string | null;
//   date_created: string;
//   full_name: string | null;
//   telephone: string | null;
//   description: string | null;
//   delivery_description: string | null;
//   address: UserAddress | null;
//   coordinates: [number, number] | null;
//   favourites: string;
// };

// GET /api/v1/users/producers/{uid}
// export type PublicProducerResponse = {
//   id: string;
//   name: string;
//   email: string;
//   image: string | null;
//   date_created: string;
//   full_name: string | null;
//   telephone: string | null;
//   description: string | null;
//   delivery_description: string | null;
//   address: UserAddress | null;
//   coordinates: [number, number] | null;
//   posts: string;
// };
