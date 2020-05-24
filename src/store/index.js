import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    isLogin: false,
    // 測試用
    userData: {
      username: "test",
    },
    roomData: {
      uri: "rest",
      rxToken: "test",
      id: "XXXXXXXXX",
    },
  },
  mutations: {
    LOGIN(state, payload) {
      // 測試用
      if (payload.username == "test" && payload.password == "testtest") {
        state.isLogin = true;
      }
    },
    // REGISTER(state, payload) {},
    LOGOUT(state) {
      state.isLogin = false;
    },
    // OPEN_ROOM(state, payload) {},
    // JOIN_ROOM(state, payload) {},
  },
  actions: {
    login: (context, payload) => {
      context.commit("LOGIN", payload);
    },
    register: (context, payload) => {
      context.commit("REGiSTER", payload);
    },
    logout: (context) => {
      context.commit("LOGOUT");
    },
    openRoom: (context, payload) => {
      context.commit("OPEN_ROOM", payload);
    },
    joinRoom: (context, payload) => {
      context.commit("JOIN_ROOM", payload);
    },
  },
  getters: {
    isLogin(state) {
      return state.isLogin;
    },
    userData(state) {
      return state.userData;
    },
    roomData(state) {
      return state.roomData;
    },
  },
});
