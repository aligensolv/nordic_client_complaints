// rootReducer.ts
import { combineReducers } from '@reduxjs/toolkit'
import ComplaintReducer from './features/complaint_reducer';
import AuthReducer from './features/auth_reducer';
import complaint_qrcode_reducer from './features/complaint_qrcode_reducer';

const rootReducer = combineReducers({
    complaint_provider: ComplaintReducer,
    complaint_qrcode_provider: complaint_qrcode_reducer,
    auth_provider: AuthReducer
});

export default rootReducer;
