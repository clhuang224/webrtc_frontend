<template>
  <div class="menu">
    <button class="closeButton" @click="closeMenu()">╳</button>
    <button class="button" @click="checkParticipants()">
      {{ $t("participants") }}
    </button>
    <button class="button" @click="leaveRoom()">
      {{ $t("leaveRoom") }}
    </button>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "Menu",
  computed: {
    ...mapGetters(["roomData"]),
  },
  methods: {
    closeMenu() {
      this.$parent.$data.toggleMenu = false;
    },
    leaveRoom() {
      this.$router.push("/");
    },
    checkParticipants() {},
  },
};
</script>
<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.menu {
  position: fixed;
  left: 5%;
  top: 5vh;
  z-index: 99;
  width: 90%;
  height: 90vh;
  border-radius: 1em;
  box-shadow: 0 0 3px lighten($textColor, 50);
  background-color: $backgroundColor;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .closeButton {
    position: absolute;
    right: 1em;
    top: 1em;
    color: $accentColor;
    @include font-size-large;
    font-weight: bold;
    background-color: transparent;
    border: none;
  }
  .button {
    @include font-size-middle;
    @include button-primary;
    margin-top: 20px;
  }
}
</style>
<i18n>
{
  "tw": {
    "leaveRoom" : "離開會議",
    "participants" : "與會者列表"
  },
  "en": {
    "leaveRoom" : "Leave the room",
    "participants" : "Participants"
  }
}
</i18n>
