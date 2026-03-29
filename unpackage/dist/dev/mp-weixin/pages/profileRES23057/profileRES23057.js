"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      usernameWangPengChao: "",
      avatarWangPengChao: "",
      bioWangPengChao: "",
      defaultAvatarWangPengChao: "/static/app/app图标.png"
    };
  },
  onLoad() {
    try {
      const stored = common_vendor.index.getStorageSync("profileWangPengChao");
      if (stored) {
        this.usernameWangPengChao = stored.usernameWangPengChao || "";
        this.avatarWangPengChao = stored.avatarWangPengChao || "";
        this.bioWangPengChao = stored.bioWangPengChao || "";
      }
    } catch (e) {
      common_vendor.index.__f__("error", "at pages/profileRES23057/profileRES23057.vue:57", "读取本地用户资料失败 WangPengChao:", e);
    }
  },
  methods: {
    // 选择头像
    chooseAvatarWangPengChao() {
      common_vendor.index.chooseImage({
        count: 1,
        sourceType: ["album", "camera"],
        success: (res) => {
          if (res.tempFilePaths && res.tempFilePaths.length > 0) {
            this.avatarWangPengChao = res.tempFilePaths[0];
          }
        }
      });
    },
    // 保存资料到本地
    saveProfileWangPengChao() {
      const data = {
        usernameWangPengChao: this.usernameWangPengChao,
        avatarWangPengChao: this.avatarWangPengChao,
        bioWangPengChao: this.bioWangPengChao
      };
      try {
        common_vendor.index.setStorageSync("profileWangPengChao", data);
        common_vendor.index.showToast({
          title: "保存成功",
          icon: "success"
        });
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/profileRES23057/profileRES23057.vue:88", "保存本地用户资料失败 WangPengChao:", e);
        common_vendor.index.showToast({
          title: "保存失败",
          icon: "none"
        });
      }
    },
    logoutWangPengChao() {
      common_vendor.index.showToast({
        title: "已退出登录",
        icon: "success"
      });
      common_vendor.index.reLaunch({
        url: "/pages/loginRES23057/loginRES23057"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.avatarWangPengChao || $data.defaultAvatarWangPengChao,
    b: common_vendor.o((...args) => $options.chooseAvatarWangPengChao && $options.chooseAvatarWangPengChao(...args)),
    c: $data.usernameWangPengChao,
    d: common_vendor.o(($event) => $data.usernameWangPengChao = $event.detail.value),
    e: $data.bioWangPengChao,
    f: common_vendor.o(($event) => $data.bioWangPengChao = $event.detail.value),
    g: common_vendor.o((...args) => $options.saveProfileWangPengChao && $options.saveProfileWangPengChao(...args)),
    h: common_vendor.o((...args) => $options.logoutWangPengChao && $options.logoutWangPengChao(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profileRES23057/profileRES23057.js.map
