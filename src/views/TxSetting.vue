<template>
  <div class="txSetting">
    <form class="form" @submit.prevent="openRoom()">
      <h2 class="fieldTitle">{{ $t("roomId") }}</h2>
      <div class="field">{{ roomData.id }}</div>
      <h2 class="fieldTitle">{{ $t("password") }}</h2>
      <div class="field">
        <label for="togglePassword">{{ $t("ifUsingPassword") }}</label>
        <button
          class="switchButton"
          id="togglePassword"
          :class="{ active: passwordDisabled === false }"
          @click="passwordDisabled = !passwordDisabled"
        ></button>
      </div>
      <div class="field" v-if="passwordDisabled === false">
        <input
          type="password"
          class="input"
          :placeholder="`${$t('enter', { item: $t('password') })}`"
        />
      </div>
      <div class="iconButtons">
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
      </div>
      <input type="submit" class="button" :value="$t('openRoom')" />
    </form>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "TxSetting",
  data() {
    return {
      passwordDisabled: true,
      password: "",
      shareScreen: true,
      shareVoice: true,
    };
  },
  computed: {
    ...mapGetters(["userData", "roomData"]),
  },
  methods: {
    openRoom() {
      this.$store.dispatch("openRoom", {
        password: this.password,
        shareScreen: this.shareScreen,
        shareVoice: this.shareVoice,
      });
      this.$router.push("/txRoom");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.txSetting {
  height: 100%;
}
.txSetting .form {
  display: flex;
  flex-direction: column;
  .fieldTitle {
    @include font-size-regular;
    padding: 0 1em;
    margin: 2.5em 0 0.5em 0;
  }
  .field {
    @include font-size-middle;
    border-width: 1px 0;
    border-style: solid;
    border-color: lighten($textColor, 50);
    padding: 0.5em 1em;
    & + .field {
      border-top: none;
    }
    display: flex;
    justify-content: space-between;
    align-items: center;
    .switchButton {
      margin-right: 1.5em;
      @include button-switch;
    }
    .input {
      width: 100%;
      height: 100%;
      border: none;
      background-color: transparent;
      @include font-size-middle;
    }
  }
  .button {
    align-self: center;
    @include font-size-middle;
    @include button-primary;
  }
  .iconButtons {
    align-self: center;
    display: flex;
    justify-content: center;
    padding: 1em;
    .iconButton {
      @include button-icon(5em, 5em);
      margin: 5px 10px;
      &.shareScreen {
        background-image: url(../assets/img/icon-shareScreen.svg);
      }
      &.shareVoice {
        background-image: url(../assets/img/icon-shareVoice.svg);
      }
    }
  }
}
</style>

<i18n>
{
  "tw": {
    "roomId" : "會議編號",
    "openRoom" : "開啟會議",
    "password" : "密碼",
    "ifUsingPassword" : "是否使用密碼",
    "enter" : "請輸入{item}"
  },
  "en": {
    "roomId" : "Room number",
    "openRoom" : "Host the room",
    "password" : "Password",
    "ifUsingPassword" : "To set a password",
    "enter" : "Enter the {item}"
  }
}
</i18n>
