"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      newTodoWangPengChao: "",
      // 待办列表： id, text, done 
      todoListWangPengChao: []
    };
  },
  onLoad() {
    try {
      const stored = common_vendor.index.getStorageSync("todoListWangPengChao");
      if (stored && Array.isArray(stored)) {
        this.todoListWangPengChao = stored;
      }
    } catch (e) {
      common_vendor.index.__f__("error", "at pages/todolistRES23057/todolistRES23057.vue:53", "读取本地待办失败 WangPengChao:", e);
    }
  },
  methods: {
    // 新增待办
    addTodoWangPengChao() {
      const text = this.newTodoWangPengChao && this.newTodoWangPengChao.trim();
      if (!text) {
        common_vendor.index.showToast({
          title: "请输入待办内容",
          icon: "none"
        });
        return;
      }
      this.todoListWangPengChao.unshift({
        id: Date.now(),
        text,
        done: false
      });
      this.newTodoWangPengChao = "";
      this.saveTodosWangPengChao();
    },
    // 切换完成状态
    toggleDoneWangPengChao(id) {
      this.todoListWangPengChao = this.todoListWangPengChao.map((item) => {
        if (item.id === id) {
          return { ...item, done: !item.done };
        }
        return item;
      });
      this.saveTodosWangPengChao();
    },
    // 删除待办
    deleteTodoWangPengChao(id) {
      this.todoListWangPengChao = this.todoListWangPengChao.filter((item) => item.id !== id);
      this.saveTodosWangPengChao();
    },
    // 保存到本地 Storage
    saveTodosWangPengChao() {
      try {
        common_vendor.index.setStorageSync("todoListWangPengChao", this.todoListWangPengChao);
      } catch (e) {
        common_vendor.index.__f__("error", "at pages/todolistRES23057/todolistRES23057.vue:99", "保存本地待办失败 WangPengChao:", e);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.addTodoWangPengChao && $options.addTodoWangPengChao(...args)),
    b: $data.newTodoWangPengChao,
    c: common_vendor.o(($event) => $data.newTodoWangPengChao = $event.detail.value),
    d: common_vendor.o((...args) => $options.addTodoWangPengChao && $options.addTodoWangPengChao(...args)),
    e: $data.todoListWangPengChao.length
  }, $data.todoListWangPengChao.length ? {
    f: common_vendor.f($data.todoListWangPengChao, (item, k0, i0) => {
      return common_vendor.e({
        a: item.done
      }, item.done ? {} : {}, {
        b: item.done ? 1 : "",
        c: common_vendor.t(item.text),
        d: item.done ? 1 : "",
        e: common_vendor.o(($event) => $options.toggleDoneWangPengChao(item.id), item.id),
        f: common_vendor.o(($event) => $options.deleteTodoWangPengChao(item.id), item.id),
        g: item.id
      });
    })
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/todolistRES23057/todolistRES23057.js.map
