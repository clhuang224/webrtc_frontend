import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    isLogin: false,
    userData: {},
    roomData: {}
  },
  mutations: {
    // LOGIN(state, payload) {},
    // REGISTER(state, payload) {},
  },
  actions: {
    login: (context, payload) => {
      context.commit("LOGIN", payload);
    },
    register: (context, payload) => {
      context.commit("REGiSTER", payload);
    }
  },
  modules: {}
});
