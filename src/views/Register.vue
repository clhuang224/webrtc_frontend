<template>
  <div class="register">
    <form class="form" @submit.prevent="register()">
      <div class="input">
        <input
          id="name"
          type="text"
          v-model="name"
          :class="{ hasValue: name !== '' }"
          required
        />
        <label for="name">{{ $t("name") }}</label>
      </div>
      <div class="input">
        <input
          id="email"
          type="email"
          v-model="email"
          :class="{ hasValue: email !== '' }"
          required
        />
        <label for="email">{{ $t("email") }}</label>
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
      <div class="input">
        <input
          id="confirmPassword"
          type="password"
          v-model="confirmPassword"
          :class="{ hasValue: confirmPassword !== '' }"
          required
        />
        <label for="confirmPassword">{{ $t("confirmPassword") }}</label>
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
import { mapGetters } from "vuex";
export default {
  name: "Register",
  data() {
    return {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
  },
  computed: {
    ...mapGetters(["registerResponse"]),
  },
  methods: {
    register() {
      this.$store.dispatch("register", {
        name: this.name,
        email: this.email,
        password: this.password,
        password2: this.confirmPassword,
      });
      if (this.registerResponse.success) {
        alert(this.$t("registerSucceed"));
        this.$router.push("/login");
      }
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
    "name" : "暱稱",
    "email" : "信箱",
    "password" : "密碼",
    "confirmPassword" : "確認密碼",
    "ifHavingAccount" : "已經有帳號了嗎？",
    "registerSucceed" : "註冊成功"
  },
  "en": {
    "login" : "Login",
    "register" : "Register",
    "name" : "Name",
    "email" : "Email",
    "password" : "Password",
    "confirmPassword" : "Comfirm password",
    "ifHavingAccount" : "Already have a account ?",
    "registerSucceed" : "Register succeed"
  }
}
</i18n>
