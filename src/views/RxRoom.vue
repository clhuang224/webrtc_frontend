<template>
  <div class="rxRoom">
    <Menu v-if="toggleMenu === true" />
    <video class="video" autoplay></video>
    <div class="iconButtons" :class="{ active: toggleButtons === true }">
      <button class="toggleButtons" @click="toggleButtons = !toggleButtons">
        <span v-if="toggleButtons === false">↑</span><span v-else>↓</span>
      </button>
      <button
        class="iconButton isTalking"
        :class="{ active: isTalking === true }"
        @click="isTalking = !isTalking"
      ></button>
      <button
        class="iconButton isAnnotating"
        :class="{ active: isAnnotating === true }"
        @click="isAnnotating = !isAnnotating"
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
  name: "RxRoom",
  components: { Menu },
  data() {
    return {
      toggleButtons: false,
      isTalking: false,
      isAnnotating: false,
      toggleMenu: false,
    };
  },
  computed: {
    ...mapGetters(["roomData"]),
  },
  methods: {
    talk() {},
    annotate() {},
  },
};
</script>
<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.rxRoom {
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
      &.isAnnotating {
        background-image: url(../assets/img/icon-annotator.svg);
      }
      &.isTalking {
        background-image: url(../assets/img/icon-talker.svg);
      }
      &.toggleMenu {
        background-image: url(../assets/img/icon-menu.svg);
      }
    }
  }
}
</style>
