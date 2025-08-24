import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    user_id: null,
    user_name: null,
    user_lastName: null,
    user_email: null,
    user_phoneNumber: null,
  }),
  actions: {
    setUserId(data) {
      this.user_id = data;
    },
    setUserName(data) {
      this.user_name = data;
    },
    setUserLastName(data) {
      this.user_lastName = data;
    },
    setUserEmail(data) {
      this.user_email = data;
    },
    setUserPhoneNumber(data) {
      this.user_phoneNumber = data;
    },
  }
});
