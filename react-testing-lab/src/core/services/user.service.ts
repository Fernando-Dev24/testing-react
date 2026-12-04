export type UserAdress = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: number;
    lng: number;
  };
};

export type UserCompany = {
  name: string;
  catchPhrase: string;
  bs: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  address: UserAdress;
  phone: string;
  website: string;
  company: UserCompany;
};

export const ENDPOINT = "https://jsonplaceholder.typicode.com";

export const userService = {
  async getUsers(options?: { signal?: AbortSignal }): Promise<User[]> {
    const response = await fetch(`${ENDPOINT}/users`, {
      signal: options?.signal,
    });
    if (!response.ok) {
      throw new Error(`Error al obtener usuarios: ${response.status}`);
    }

    return response.json();
  },
};
