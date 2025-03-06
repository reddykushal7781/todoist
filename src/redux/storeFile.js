import { configureStore } from '@reduxjs/toolkit';
import storeReducer from './actionsFile';

export const store = configureStore({
    reducer: {
        data: storeReducer,
    }
})