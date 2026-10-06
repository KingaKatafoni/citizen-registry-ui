interface CitizenResponse  {
    id: number;
    firstName: string;
    lastName: string;
    pesel: string;
    dateOfBirth: string;
    gender: string;
    email?: string;
    address: Address;
}

interface Address {
    street: string;
    buildingNumber: string;
    city: string;
    zipCode: string;
    voivodeship: string;

}

const filterByCity =
    (citizens: CitizenResponse[], city: string): CitizenResponse[] => {
        return citizens.filter(citizen => citizen.address.city === city);
    }



// TypeScript jest uzywany przez Angular dlatego, że zapewnia bezpieczenstwo typów, bledy sa wylapywane na etapie kompilacji,
// lepiej jest wspierany przez IDE (autouzupełnainie, refaktoring), ułatwia utrzymywanie projektów.
// JavaScript jest jezykiem przegladarek i jest dynamicznie typowany, czyli zmiennej najpierw moge przypisac string a nastepnie
// zmienic na number i kompilator nie protestuje.