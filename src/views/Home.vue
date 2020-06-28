<template>
  <div class="home">
    <div class="greet">{{ $t("greet", { name: loginResponse.name }) }}</div>
    <router-link to="/setting" tag="button" class="button">{{
      $t("joinRoom")
    }}</router-link>
    <button class="button logoutButton" @click="logout()">
      {{ $t("logout") }}
    </button>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "Home",
  computed: {
    ...mapGetters(["loginResponse"])
  },
  methods: {
    logout() {
      this.$store.dispatch("logout", { email: this.loginResponse.email });
      this.$router.push("/login");
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.home {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  .greet {
    @include font-size-large;
  }
  .button {
    @include font-size-middle;
    @include button-primary;
    width: 11em;
    margin-top: 20px;
  }
}
</style>

<i18n>
{
  "tw": {
    "greet" : "{name}，您好！",
    "roomId" : "會議編號",
    "joinRoom" : "加入會議",
    "logout" : "登出"
  },
  "en": {
    "greet" : "Hi! {name}",
    "roomId" : "Room number",
    "joinRoom" : "Join a room",
    "logout" : "Logout"
  }
}
</i18n>
