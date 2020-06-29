<template>
  <div class="setting">
    <form class="form" @submit.prevent="joinRoom()">
      <h2 class="fieldTitle">{{ $t("roomId") }}</h2>
      <div class="field">
        <input
          type="text"
          class="input"
          v-model="roomId"
          :placeholder="`${$t('enter', { item: $t('roomId') })}`"
          required
        />
      </div>
      <h2 class="fieldTitle">{{ $t("password") }}</h2>
      <div class="field">
        <input
          type="password"
          class="input"
          v-model="password"
          :placeholder="
            `${$t('enter', { item: $t('password') })}${$t('emptyIfNotSet')}`
          "
        />
      </div>
      <input type="submit" class="button" :value="`${$t('joinRoom')}`" />
    </form>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "setting",
  data() {
    return {
      roomId: "",
      password: ""
    };
  },
  computed: {
    ...mapGetters(["loginResponse","joinRoomResponse"])
  },
  methods: {
    joinRoom() {
      this.$store
        .dispatch("joinRoom", {
          email: this.loginResponse.email,
          roomid: this.roomId,
          password: this.password
        })
        .then(() => {
          if (this.joinRoomResponse.success === true) {
            this.$router.push(`/room/${this.roomId}`);
          } else {
            alert(this.joinRoomResponse.msg);
          }
        });
    }
  }
};
</script>

<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.setting {
  height: 100%;
}
.setting .form {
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
    margin-top: 2.5em;
  }
}
</style>
<i18n>
{
  "tw": {
    "roomId" : "會議編號",
    "joinRoom" : "加入會議",
    "password" : "密碼",
    "enter" : "請輸入{item}",
    "emptyIfNotSet" : "（若無則空白）"
  },
  "en": {
    "roomId" : "Room number",
    "joinRoom" : "Join the room",
    "password" : "Password",
    "enter" : "Enter the {item}",
    "emptyIfNotSet" : "(empty if not set)"
  }
}
</i18n>
