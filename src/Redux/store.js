import { configureStore } from '@reduxjs/toolkit';
import storeReducer from './actions';

export const store = configureStore({
    reducer: {
        data: storeReducer,
    }
})