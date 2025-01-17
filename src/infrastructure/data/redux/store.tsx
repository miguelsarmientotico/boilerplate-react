import { configureStore } from '@reduxjs/toolkit';
//import { userReducer } from './slices';
//import { User } from '@/models';

//export interface AppStore {
//user: User;
//}

const store = configureStore<AppStore>({
  reducer: {
    //user: userReducer,
  },
});

export default store;
