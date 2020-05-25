<template>
  <div class="room">
    <Menu v-if="toggleMenu === true" />
    <video class="video" id="remoteVideo" autoplay />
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
import { MgSdk } from "../assets/js/mgsdk.js";
export default {
  name: "room",
  components: { Menu },
  data() {
    return {
      toggleButtons: false,
      isTalking: false,
      isAnnotating: false,
      toggleMenu: false,
      API_BASE_URL: `${process.env.VUE_APP_SERVER}`,
      DISPLAY_NAME: "DemoOnline",
      conn: null,
      session: null,
    };
  },
  computed: {
    ...mapGetters(["roomData"]),
  },
  methods: {
    talk() {},
    annotate() {},
    async jsonApiGet(apiUrl) {
      let result;
      await this.$http({
        method: "get",
        url: apiUrl,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          // Authorization: "Bearer " + token,
        },
        // data: data,
      })
        .then((res) => {
          result = res;
        })
        .catch((err) => {
          result = err;
        });
      return result;
    },
    connectService(service, uri, token, stream, displayName) {
      this.conn = MgSdk.connect(service, uri, token, stream, displayName);

      this.conn.onopen = async () => {
        console.log("onopen");
      };

      this.conn.onclose = async () => {
        console.log("onclose");
        this.setRemoteVideo(null);
      };

      this.conn.onsignalingstatechange = async () => {
        console.log("onsignalingstatechange", this.conn.signalingState);
      };

      this.conn.oniceconnectionstatechange = async () => {
        console.log("oniceconnectionstatechange", this.conn.iceConnectionState);
      };

      this.conn.ontrack = async (evt) => {
        console.log("ontrack");
        this.setRemoteVideo(evt.streams[0]);
      };

      // mcu layout
      this.conn.onlayout = async (evt) => {
        console.log("onlayout", evt);
      };
    },
    setRemoteVideo(stream) {
      MgSdk.setVideoStream("#remoteVideo", stream);
    },
    async startRx() {
      let result = await this.jsonApiGet(
        this.API_BASE_URL + "/sessions/123456"
      );
      if (!result) {
        console.log("session data error:", result);
      } else {
        this.session = result.data.data;
        console.log("Session:", this.session);
        await this.connectService(
          "spRx",
          this.session.uri,
          this.session.rxToken,
          null,
          this.DISPLAY_NAME
        );
      }
    },
  },
  mounted() {
    this.startRx();
  },
};
</script>
<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.room {
  position: relative;
  height: 100%;
  .video {
    background-color: $textColor;
    height: 100%;
    width: 100%;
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
