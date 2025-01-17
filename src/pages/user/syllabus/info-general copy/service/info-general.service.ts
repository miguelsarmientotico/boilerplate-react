import { User } from '../model/user.model';
import { loadAbort } from '@/utils/load-abort-axios.utility';
import { instance } from '@/utils/axios.config';

export const login = () => {
  const controller = loadAbort();
  return {
    call: instance.get<User>('/character/2', { signal: controller.signal }),
    controller,
  };
};

export const getMorty = () => {
  return instance.get<User>('/character/2');
};

export const getRick = () => {
  return instance.get<User>('/character/1');
};

export const getCoolMorty = () => {
  const controller = loadAbort();
  return {
    call: instance.get<User>('/character/2', { signal: controller.signal }),
    controller,
  };
};

export const getCoolRick = () => {
  const controller = loadAbort();
  return {
    call: instance.get<User>('/character/1', { signal: controller.signal }),
    controller,
  };
};
