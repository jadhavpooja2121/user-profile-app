import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: '',
  password: '',
  loading: false,
  responseData: null,
  isEnabledPassword: false,
  requestError: null,
  usernameError: null,
  passwordError: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setName(state, action) {
      state.name = action.payload;
    },
    setPassword(state, action) {
      state.password = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setResponseData(state, action) {
      state.responseData = action.payload;
    },
    setRequestError(state, action) {
      state.requestError = action.payload;
    },
    setUsernameError(state, action) {
      state.usernameError = action.payload;
    },
    setPasswordError(state, action) {
      state.passwordError = action.payload;
    },
    togglePassword(state) {
      state.isEnabledPassword = !state.isEnabledPassword;
    },
  },
});

export const {
  setName,
  setPassword,
  setLoading,
  setResponseData,
  setRequestError,
  setUsernameError,
  setPasswordError,
  togglePassword,
} = userSlice.actions;

export default userSlice.reducer;
