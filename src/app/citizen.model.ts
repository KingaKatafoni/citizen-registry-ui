
export interface Citizen {
  id?: number;
  firstName: string;
  lastName: string;
  pesel: string;
  dateOfBirth?: string;
  gender?: string;
  email?:string;
  address?: Address;
}

export interface Address {
  street: string;
  buildingNumber: string;
  city: string;
  zipCode: string;
  voivodeship: string;
}


