<template>
  <div id="app">
    <div
      class="cover"
      :class="{ hide: logoShowing === false }"
      @click="logoShowing = false"
    >
      <div class="logo"><img src="./assets/img/logo.png" alt="" /></div>
    </div>
    <router-view />
  </div>
</template>
<script>
export default {
  data() {
    return {
      logoShowing: true,
    };
  },
  created() {
    setInterval(
      function() {
        this.logoShowing = false;
      }.bind(this),
      1000
    );
  },
};
</script>
<style lang="scss">
@import "./assets/scss/_variable.scss";
@import "./assets/scss/_reset.scss";
* {
  font-family: $font-family-primary;
  font-weight: $font-weight-regular;
}
#app {
  margin: auto;
  min-width: $mobile-small;
  height: 100vh;
  overflow: hidden;
  & > .cover {
    position: fixed;
    height: 100vh;
    width: 100vw;
    background-color: #000;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: 0.5s all;
    z-index: 999;
    img {
      width: 100%;
      height: auto;
    }
    &.hide {
      transform: translateX(-100%);
    }
  }
}
</style>
