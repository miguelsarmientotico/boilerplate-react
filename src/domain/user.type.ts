import { Roles } from './role.type';

export interface ApiUser {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: UserAssociatedUrl;
  location: UserAssociatedUrl;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

interface UserAssociatedUrl {
  name: string;
  url: string;
}

export interface User {
  id: number;
  name: string;
  status: string;
  origin: UserAssociatedUrl;
  role: Roles | null;
}

const EmptyUserAssociatedUrl = {
  name: '',
  url: '',
};

export const UserEmptyState: User = {
  id: 0,
  name: '',
  status: '',
  origin: EmptyUserAssociatedUrl,
  role: Roles.USER,
};
