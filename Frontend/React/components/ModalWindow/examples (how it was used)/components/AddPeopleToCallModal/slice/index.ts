import { createSlice } from '@reduxjs/toolkit';
import { CONTACTS_MODULE_NAME } from 'modules/Contacts/constants/api';

type State = {
  activeTab: string;
  searchQuery: string;
};

const initialState: State = {
  activeTab: CONTACTS_MODULE_NAME,
  searchQuery: '',
};

const addPeopleToCallSlice = createSlice({
  name: 'addPeopleToCall',
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setActiveTab, setSearchQuery } = addPeopleToCallSlice.actions;
export default addPeopleToCallSlice.reducer;
