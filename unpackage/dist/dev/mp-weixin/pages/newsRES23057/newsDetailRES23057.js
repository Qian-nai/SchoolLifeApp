"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      detailWangPengChao: {
        id: "",
        title: "",
        category: "",
        publishTime: "",
        author: "",
        summary: "",
        content: ""
      }
    };
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel && this.getOpenerEventChannel();
    if (eventChannel) {
      eventChannel.on("newsDataWangPengChao", (data) => {
        this.detailWangPengChao = data || this.detailWangPengChao;
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.detailWangPengChao.title),
    b: common_vendor.t($data.detailWangPengChao.category),
    c: common_vendor.t($data.detailWangPengChao.publishTime),
    d: common_vendor.t($data.detailWangPengChao.content),
    e: common_vendor.t($data.detailWangPengChao.author)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/newsRES23057/newsDetailRES23057.js.map
