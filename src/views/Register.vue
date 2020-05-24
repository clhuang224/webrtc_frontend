<template>
  <div class="register">
    <form class="form" @submit.prevent="register()">
      <div class="input">
        <input
          id="username"
          type="text"
          v-model="username"
          :class="{ hasValue: username !== '' }"
          required
        />
        <label for="username">{{ $t("username") }}</label>
      </div>
      <div class="input">
        <input
          id="password"
          type="password"
          v-model="password"
          :class="{ hasValue: password !== '' }"
          required
        />
        <label for="password">{{ $t("password") }}</label>
      </div>
      <input type="submit" class="button" :value="`${$t('register')}`" />
    </form>
    <aside class="aside">
      <span
        >{{ $t("ifHavingAccount") }}
        <router-link to="/login" tag="button">{{
          $t("login")
        }}</router-link></span
      >
    </aside>
  </div>
</template>

<script>
export default {
  name: "Register",
  data() {
    return {
      username: "",
      password: "",
    };
  },
  methods: {
    register() {
      this.$store.dispatch("register", {
        username: this.username,
        password: this.password,
      });
      this.$router.push("/login");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "../assets/scss/_variable.scss";
.register {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  @include font-size-regular;
  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}
.form {
  .input {
    display: flex;
    align-items: center;
    border: 1px solid #aaa;
    border-radius: 5px;
    margin: 0.5em;
    width: 90%;
    position: relative;

    @include font-size-middle;
    &:focus-within {
      border-color: $accentColor;
      label {
        transform: translateY(-1.5em);
        background-color: #fff;
        color: $accentColor;
        font-size: 0.8em;
      }
    }
    input.hasValue ~ label {
      transform: translateY(-1.5em);
      background-color: #fff;
      font-size: 0.8em;
    }
    label {
      transition: 0.2s all;
      text-align: center;
      position: absolute;
      padding: 5px;
      left: 10px;
    }
    input {
      padding: 10px;
      border: none;
      background: transparent;
      width: 100%;
    }
  }
  .button {
    @include font-size-middle;
    @include button-primary;
  }
}
.aside {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-top: 20%;
  @include font-size-regular;
  button {
    @include font-size-regular;
    @include button-secondary;
    margin-top: 1em;
  }
}
</style>

<i18n>
{
  "tw": {
    "login" : "登入",
    "register" : "註冊",
    "username" : "帳號",
    "password" : "密碼",
    "ifHavingAccount" : "已經有帳號了嗎？"
  },
  "en": {
    "login" : "login",
    "register" : "register",
    "username" : "username",
    "password" : "password",
    "ifHavingAccount" : "Already have a account ?"
  }
}
</i18n>
