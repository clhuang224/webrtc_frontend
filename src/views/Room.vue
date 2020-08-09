<template>
  <div :class="$style.room">
    <Menu v-if="toggleMenu === true" />
    <video :class="$style.video" id="remoteVideo" autoplay />
    <div :class="$style.iconButtons">
      <button
        :class="[$style.isTalking, { [$style.active]: isTalking === true }]"
        @click="isTalking = !isTalking"
      >
        {{ $t("chat") }}
      </button>
      <button
        :class="[
          $style.isAnnotating,
          { [$style.active]: isAnnotating === true }
        ]"
        @click="isAnnotating = !isAnnotating"
      >
        {{ $t("annotate") }}
      </button>
      <button
        :class="[$style.toggleMenu, { [$style.active]: toggleMenu === true }]"
        @click="toggleMenu = !toggleMenu"
      >
        {{ $t("menu") }}
      </button>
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
      isTalking: false,
      isAnnotating: false,
      toggleMenu: false,
      API_BASE_URL: `${process.env.VUE_APP_SERVER}`,
      DISPLAY_NAME: "DemoOnline",
      conn: null,
      session: null
    };
  },
  computed: {
    ...mapGetters(["joinRoomResponse"])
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
          "Content-Type": "application/json; charset=utf-8"
        }
      })
        .then(res => {
          result = res;
        })
        .catch(err => {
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

      this.conn.ontrack = async evt => {
        console.log("ontrack");
        this.setRemoteVideo(evt.streams[0]);
      };

      // mcu layout
      this.conn.onlayout = async evt => {
        console.log("onlayout", evt);
      };
    },
    setRemoteVideo(stream) {
      MgSdk.setVideoStream("#remoteVideo", stream);
    },
    async startRx() {
      await this.connectService(
        "spRx",
        this.joinRoomResponse.data.data.uri,
        this.joinRoomResponse.data.data.rxToken,
        null,
        this.DISPLAY_NAME
      );
    }
  },
  mounted() {
    this.startRx();
  }
};
</script>
<style lang="scss" module>
@import "../assets/scss/_mixin.scss";
.room {
  display: flex;
  align-items: center;
  flex-direction: column;
  height: 100%;
  .video {
    width: 100%;
    background-color: #000;
    height: calc(100% - 130px);
  }
  .iconButtons {
    height: 130px;
    width: 100%;
    background-color: $backgroundColor;
    display: flex;
    justify-content: center;
    position: relative;
    button {
      width: 207px;
      font-size: 1.25rem;
    }
    &::before {
      content: "";
      display: block;
      width: 300px;
      background-image: url("~@/assets/img/logo-s.png");
      background-repeat: no-repeat;
      background-position: center;
      position: absolute;
      left: 45px;
      top: 0;
      bottom: 0;
    }
    .isAnnotating {
      @include button-icon(
        "~@/assets/img/annotate.svg",
        "~@/assets/img/annotate-hover.svg"
      );
    }
    .isTalking {
      @include button-icon(
        "~@/assets/img/chat.svg",
        "~@/assets/img/chat-hover.svg"
      );
    }
    .toggleMenu {
      @include button-icon(
        "~@/assets/img/menu.svg",
        "~@/assets/img/menu-hover.svg"
      );
    }
  }
  @media (max-width: 1300px) {
    .iconButtons::before {
      left: 31px;
      width: 210px;
      background-size: 210px 42px;
    }
  }
  @media (max-width: 1095px) {
    .video {
      height: calc(100% - 93px);
    }
    .iconButtons {
      height: 93px;
      button {
        width: 147px;
      }
    }
  }
  @media (max-width: 910px) {
    .iconButtons::before {
      display: none;
    }
  }
  @media (max-width: 360px) {
    .video {
      height: calc(100% - 70px);
    }
    .iconButtons {
      display: flex;
      height: 70px;
      button {
        flex: 1;
        font-size: 1rem;
      }
      &::before {
        display: none;
      }
    }
  }
}
</style>
<i18n>
{
  "tw": {
    "chat" : "發言",
    "annotate" : "畫筆",
    "menu" : "選單"
  },
  "en": {
    "chat" : "Chat",
    "annotate" : "Annotate",
    "menu" : "Menu"
  }
}
</i18n>
