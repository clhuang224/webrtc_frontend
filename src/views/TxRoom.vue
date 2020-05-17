<template>
  <div class="txRoom">
    <Menu v-if="toggleMenu === true" />
    <video class="video" autoplay></video>
    <div class="iconButtons" :class="{ active: toggleButtons === true }">
      <button class="toggleButtons" @click="toggleButtons = !toggleButtons">
        <span v-if="toggleButtons === false">↑</span><span v-else>↓</span>
      </button>
      <button
        class="iconButton shareScreen"
        :class="{ active: shareScreen === true }"
        @click="shareScreen = !shareScreen"
      ></button>
      <button
        class="iconButton shareVoice"
        :class="{ active: shareVoice === true }"
        @click="shareVoice = !shareVoice"
      ></button>
      <button
        class="iconButton toggleMenu active"
        @click="toggleMenu = !toggleMenu"
      ></button>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import Menu from "../components/Menu";
export default {
  name: "TxRoom",
  components: { Menu },
  data() {
    return {
      toggleButtons: false,
      shareScreen: true,
      shareVoice: true,
      toggleMenu: false,
    };
  },
  computed: {
    ...mapGetters(["roomData"]),
  },
  methods: {
    updateRoom() {},
    leaveRoom() {},
    checkParticipants() {},
  },
};
</script>
<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.txRoom {
  position: relative;
  height: 100%;
  .video {
    background-color: $textColor;
    height: 100%;
    z-index: 1;
  }
  .iconButtons {
    line-height: normal;
    position: absolute;
    bottom: -7em;
    left: 0;
    width: 100%;
    padding: 1em 0;
    background-color: $backgroundColor;
    display: flex;
    justify-content: center;
    transition: 0.5s;
    &.active {
      transform: translateY(-7em);
    }
    .toggleButtons {
      @include font-size-large;
      border: none;
      border-radius: 50% 50% 0 0;
      color: $accentColor;
      background-color: $backgroundColor;
      position: absolute;
      width: 3em;
      height: 3em;
      top: -2.5em;
      right: 0;
      span {
        display: block;
        margin-top: -0.5em;
      }
    }
    .iconButton {
      @include button-icon(5em, 5em);
      margin: 5px 10px;
      &.shareScreen {
        background-image: url(../assets/img/icon-shareScreen.svg);
      }
      &.shareVoice {
        background-image: url(../assets/img/icon-shareVoice.svg);
      }
      &.toggleMenu {
        background-image: url(../assets/img/icon-menu.svg);
      }
    }
  }
}
</style>
