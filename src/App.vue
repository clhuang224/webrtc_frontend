<template>
  <div id="app">
    <div
      class="cover"
      :class="{ hide: logoShowing === false }"
      @click="logoShowing = false"
    >
      <div class="content"><img src="./assets/img/logo-m.svg" /></div>
    </div>
    <router-view />
  </div>
</template>
<script>
export default {
  data() {
    return {
      logoShowing: true
    };
  },
  created() {
    setInterval(
      function() {
        // this.logoShowing = false;
      }.bind(this),
      3000
    );
  }
};
</script>
<style lang="scss">
@import "./assets/scss/_mixin.scss";
@import "./assets/scss/_reset.scss";
$logoWidth: 580px;
$logoHeight: 575px;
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
    @include page-desktop;
    position: fixed;
    width: 100%;
    transition: 0.5s all;
    z-index: 999;
    overflow: hidden;
    .content {
      @include flex-layout(row, center, center);
    }
    &.hide {
      transform: translateX(-100%);
    }
  }
}
</style>
