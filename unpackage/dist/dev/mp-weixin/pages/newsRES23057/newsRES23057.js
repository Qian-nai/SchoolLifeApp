"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      newsListWangPengChao: [],
      // 错误信息
      errorWangPengChao: ""
    };
  },
  onLoad() {
    this.getNewsListWangPengChao();
  },
  methods: {
    getNewsListWangPengChao() {
      this.errorWangPengChao = "";
      common_vendor.index.request({
        url: "http://127.0.0.1:4523/m1/7564997-7302586-default/news/list",
        method: "GET",
        success: (res) => {
          this.newsListWangPengChao = res.data.data;
          common_vendor.index.__f__("log", "at pages/newsRES23057/newsRES23057.vue:44", "新闻列表获取成功:", this.newsListWangPengChao);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/newsRES23057/newsRES23057.vue:47", "新闻列表获取失败:", err);
          this.errorWangPengChao = "新闻获取失败，请检查网络后重试";
        }
      });
    },
    // 跳转到新闻详情页
    goNewsDetailWangPengChao(item) {
      common_vendor.index.navigateTo({
        url: "/pages/newsRES23057/newsDetailRES23057",
        success: (res) => {
          res.eventChannel.emit("newsDataWangPengChao", item);
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.errorWangPengChao
  }, $data.errorWangPengChao ? {
    b: common_vendor.t($data.errorWangPengChao),
    c: common_vendor.o((...args) => $options.getNewsListWangPengChao && $options.getNewsListWangPengChao(...args))
  } : {}, {
    d: common_vendor.f($data.newsListWangPengChao, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.category),
        c: common_vendor.t(item.publishTime),
        d: common_vendor.t(item.author),
        e: common_vendor.t(item.summary),
        f: item.id,
        g: common_vendor.o(($event) => $options.goNewsDetailWangPengChao(item), item.id)
      };
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/newsRES23057/newsRES23057.js.map
