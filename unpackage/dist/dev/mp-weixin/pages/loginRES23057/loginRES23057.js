"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      phoneWangPengChao: "",
      // 手机号 
      passwordWangPengChao: "",
      // 密码
      passwordVisibleWangPengChao: false
      // 是否显示明文密码
    };
  },
  onLoad(options) {
    if (options && options.phone) {
      this.phoneWangPengChao = options.phone;
    }
    if (options && options.password) {
      this.passwordWangPengChao = options.password;
    }
  },
  methods: {
    togglePasswordVisibleWangPengChao() {
      this.passwordVisibleWangPengChao = !this.passwordVisibleWangPengChao;
    },
    loginWangPengChao() {
      if (!this.phoneWangPengChao || !this.passwordWangPengChao) {
        common_vendor.index.showToast({
          title: "请输入手机号和密码",
          icon: "none"
        });
        return;
      }
      common_vendor.index.request({
        url: "http://127.0.0.1:4523/m1/7564997-7302586-default/user/login",
        // 和 Apifox 中保持一致
        method: "POST",
        header: {
          "Content-Type": "application/json"
        },
        data: {
          //
          phone: this.phoneWangPengChao,
          password: this.passwordWangPengChao
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/loginRES23057/loginRES23057.vue:75", "登录接口返回 WangPengChao:", res.data);
          if (res.data.code === 0) {
            common_vendor.index.showToast({
              title: "登录成功",
              icon: "success"
            });
            common_vendor.index.reLaunch({
              url: "/pages/Welcome/WelcomeRES23057"
            });
          } else {
            common_vendor.index.showToast({
              title: res.data.msg || "登录失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/loginRES23057/loginRES23057.vue:95", "登录接口调用失败 WangPengChao:", err);
          common_vendor.index.showToast({
            title: "网络错误",
            icon: "none"
          });
        }
      });
    },
    goToRegisterWangPengChao() {
      common_vendor.index.navigateTo({
        url: "/pages/registerRES23057/registerRES23057"
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: $data.phoneWangPengChao,
    c: common_vendor.o(($event) => $data.phoneWangPengChao = $event.detail.value),
    d: $data.passwordVisibleWangPengChao ? "text" : "password",
    e: $data.passwordWangPengChao,
    f: common_vendor.o(($event) => $data.passwordWangPengChao = $event.detail.value),
    g: common_vendor.o($options.togglePasswordVisibleWangPengChao),
    h: common_vendor.p({
      size: "28",
      type: "eye-slash-filled",
      color: "#888888"
    }),
    i: common_vendor.o((...args) => $options.loginWangPengChao && $options.loginWangPengChao(...args)),
    j: common_vendor.o((...args) => $options.goToRegisterWangPengChao && $options.goToRegisterWangPengChao(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/loginRES23057/loginRES23057.js.map
