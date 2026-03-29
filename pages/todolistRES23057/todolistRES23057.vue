<template>
  <view class="todo-page">
    <view class="box">
      <input
        placeholder="请输入待办事项"
        class="todolist-input"
        v-model="newTodoWangPengChao"
        confirm-type="done"
        @confirm="addTodoWangPengChao"
      />
      <button class="add-button" @click="addTodoWangPengChao">添加</button>
    </view>

    <view class="list-box" v-if="todoListWangPengChao.length">
      <view
        class="todo-item"
        v-for="item in todoListWangPengChao"
        :key="item.id"
      >
        <view class="todo-left" @click="toggleDoneWangPengChao(item.id)">
          <view class="checkbox" :class="{ checked: item.done }">
            <text v-if="item.done" class="check-icon"></text>
          </view>
          <text class="todo-text" :class="{ 'todo-text-done': item.done }">{{ item.text }}</text>
        </view>
        <button class="delete-button" size="mini" type="warn" @click.stop="deleteTodoWangPengChao(item.id)">删除</button>
      </view>
    </view>

    <view class="empty-tip" v-else>
      <text>暂无待办事项，快来添加一条吧~</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      newTodoWangPengChao: '',
      // 待办列表： id, text, done 
      todoListWangPengChao: []
    }
  },
  onLoad() {
    // 页面加载时，从本地 Storage 读取待办列表
    try {
      const stored = uni.getStorageSync('todoListWangPengChao')
      if (stored && Array.isArray(stored)) {
        this.todoListWangPengChao = stored
      }
    } catch (e) {
      console.error('读取本地待办失败 WangPengChao:', e)
    }
  },
  methods: {
    // 新增待办
    addTodoWangPengChao() {
      const text = this.newTodoWangPengChao && this.newTodoWangPengChao.trim()
      if (!text) {
        uni.showToast({
          title: '请输入待办内容',
          icon: 'none'
        })
        return
      }

      this.todoListWangPengChao.unshift({
        id: Date.now(),
        text,
        done: false
      })
      this.newTodoWangPengChao = ''
      this.saveTodosWangPengChao()
    },

    // 切换完成状态
    toggleDoneWangPengChao(id) {
      this.todoListWangPengChao = this.todoListWangPengChao.map(item => {
        if (item.id === id) {
          return { ...item, done: !item.done }
        }
        return item
      })
      this.saveTodosWangPengChao()
    },

    // 删除待办
    deleteTodoWangPengChao(id) {
      this.todoListWangPengChao = this.todoListWangPengChao.filter(item => item.id !== id)
      this.saveTodosWangPengChao()
    },

    // 保存到本地 Storage
    saveTodosWangPengChao() {
      try {
        uni.setStorageSync('todoListWangPengChao', this.todoListWangPengChao)
      } catch (e) {
        console.error('保存本地待办失败 WangPengChao:', e)
      }
    }
  }
}
</script>

<style>
  .todo-page {
    padding: 30rpx;
  }
  .box {
    display: flex;
    align-items: center;
    margin-top: 20rpx;
  }
  .todolist-input {
    flex: 1;
    padding: 20rpx;
    border: 1rpx solid #cccccc;
    border-radius: 10rpx;
    font-size: 28rpx;
  }
  .add-button {
    margin-left: 20rpx;
    padding: 20rpx 40rpx;
    background-color: #007AFF;
    color: #ffffff;
    font-size: 28rpx;
    border: none;
    border-radius: 10rpx;
  }
  .list-box {
    margin-top: 30rpx;
  }
  .todo-item {
    padding: 20rpx 10rpx;
    border-bottom: 1rpx solid #f0f0f0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .todo-left {
    display: flex;
    align-items: center;
    flex: 1;
  }
  .checkbox {
    width: 32rpx;
    height: 32rpx;
    border-radius: 16rpx;
    border: 1rpx solid #cccccc;
    margin-right: 16rpx;
    align-items: center;
    justify-content: center;
  }
  .checkbox.checked {
    background-color: #007AFF;
    border-color: #007AFF;
  }
  .check-icon {
    font-size: 24rpx;
    color: #ffffff;
  }
  .todo-text {
    font-size: 28rpx;
    color: #333333;
  }
  .todo-text-done {
    text-decoration: line-through;
    color: #aaaaaa;
  }
  .delete-button {
    margin-left: 20rpx;
  }
  .empty-tip {
    margin-top: 60rpx;
    align-items: center;
    justify-content: center;
  }
  .empty-tip text {
    font-size: 26rpx;
    color: #999999;
  }
</style>
