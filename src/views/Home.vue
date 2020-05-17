<template>
  <div class="home">
    <div class="greet">{{ $t("greet", { name: userData.username }) }}</div>
    <div class="room">
      <div class="room-title">{{ $t("roomId") }}</div>
      <div class="room-id">{{ roomData.id }}</div>
    </div>
    <router-link to="/txSetting" tag="button" class="button">{{
      $t("openRoom")
    }}</router-link>
    <router-link to="/rxSetting" tag="button" class="button">{{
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
    ...mapGetters(["userData", "roomData"]),
  },
  methods: {
    logout() {
      this.$store.dispatch("logout");
      this.$router.push("/login");
    },
  },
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
  .room {
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    .room-title {
      @include font-size-middle;
    }
    .room-id {
      @include font-size-large;
    }
  }
  .button {
    @include font-size-middle;
    @include button-primary;
    width: 11em;
    margin-top: 20px;
  }
  .logoutButton {
    margin-top: 50px;
  }
}
</style>

<i18n>
{
  "tw": {
    "greet" : "{name}，您好！",
    "roomId" : "會議編號",
    "openRoom" : "開啟會議",
    "joinRoom" : "加入其它會議",
    "logout" : "登出"
  },
  "en": {
    "greet" : "Hi! {name}",
    "roomId" : "Room number",
    "openRoom" : "Host a room",
    "joinRoom" : "Join a room",
    "logout" : "Logout"
  }
}
</i18n>
