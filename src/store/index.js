import Vue from "vue";
import Vuex from "vuex";
import axios from "axios";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    isLogin: false,
    userData: {
      username: "test",
    },
    roomData: {
      uri: "rest",
      rxToken: "test",
      id: "XXXXXXXXX",
    },
    registerResponse: {},
    joinRoomResponse: {},
  },
  mutations: {
    IS_LOGIN(state, payload) {
      state.isLogin = payload;
    },
    USER_DATA(state, payload) {
      state.userData = payload;
    },
    REGISTER(state, payload) {
      axios({
        method: "post",
        url: `${process.env.VUE_APP_SERVER}/users/register`,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        data: payload,
      }).then((res) => {
        state.registerResponse = res;
      });
    },
    LOGOUT(state) {
      axios({
        method: "get",
        url: `${process.env.VUE_APP_SERVER}/users/logout`,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
      }).then((res) => {
        if (res.data.success === true) {
          state.isLogin = false;
        }
      });
    },
    JOIN_ROOM(state, payload) {
      axios({
        method: "post",
        url: `${process.env.VUE_APP_SERVER}/index/join/${payload.roomId}`,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        data: payload.password,
      }).then((res) => {
        state.joinRoomResponse = res;
      });
    },
  },
  actions: {
    login: (context, payload) => {
      axios({
        method: "post",
        withCredentials: true,
        url: `${process.env.VUE_APP_SERVER}/users/login`,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        data: payload,
      }).then((res) => {
        if (res.data.success === true) {
          context.commit("IS_LOGIN", true);
          context.commit("USER_DATA", res.data.result.user);
        }
      });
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
    registerResponse(state) {
      return state.registerResponse;
    },
    joinRoomResponse(state) {
      return state.joinRoomResponse;
    },
  },
});
