<!-- <template>
  <view class="detail-page">
    <view class="detail-title">{{ detailWangPengChao.title }}</view>
    <view class="detail-meta">
      <text class="detail-category">{{ detailWangPengChao.category }}</text>
      <text class="detail-time">{{ detailWangPengChao.publishTime }}</text>
      
    </view>
    <view class="detail-content">
      
      <text>{{ detailWangPengChao.content }}</text>
    </view>
    <view><text class="detail-author">{{ detailWangPengChao.author }}</text></view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      detailWangPengChao: {
        id: '',
        title: '',
        category: '',
        publishTime: '',
        author: '',
        summary: '',
        content: ''
      }
    }
  },
  onLoad() {
    // 接收列表页传过来的新闻数据
    const eventChannel = this.getOpenerEventChannel && this.getOpenerEventChannel()
    if (eventChannel) {
      eventChannel.on('newsDataWangPengChao', (data) => {
        this.detailWangPengChao = data || this.detailWangPengChao
      })
    }
  }
}
</script>

<style>
.detail-page {
  padding: 24rpx;
}
.detail-title {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 16rpx;
}
.detail-meta {
  font-size: 24rpx;
  color: #888;
  margin-bottom: 24rpx;
}
.detail-meta text {
  margin-right: 20rpx;
}
.detail-content {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
}
.detail-author {
  font-size: 24rpx;
  color: #555;
  margin-top: 40rpx;
  display: block;
}
</style> -->



<template>
  <view class="page">
    <view v-if="news" class="detail-card">
      <text class="detail-title">{{ news.title }}</text>
      <text class="detail-time">{{ news.time }}</text>
      <text class="detail-source">来源：{{ news.brief }}</text>

      <text class="detail-content">
        <!-- content 目前可能为 null，就用 url 或提示语替代 -->
        {{ news.content || '该新闻暂未提供详细内容，可点击下方“查看原文链接”。' }}
      </text>

      <view v-if="news.url" class="detail-link" @click="openOrigin">
        <text>查看原文：{{ news.url }}</text>
      </view>
    </view>

    <view v-else class="empty">
      <text>未找到该新闻内容，请返回重试。</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      newsId: null,
      news: null
    }
  },
  onLoad(query) {
    // 1. 从路由参数中取出 id（字符串，要转成数字或直接当字符串）
    const id = Number(query.id)
    this.newsId = id

    // 2. 从本地存储中读出列表
    const list = uni.getStorageSync('newsListWangPengChao') || []

    // 3. 在列表中找到对应那条
    const found = Array.isArray(list)
      ? list.find(item => item.id === id)
      : null

    if (found) {
      this.news = found
      console.log('详情页找到的新闻:', this.news)
    } else {
      console.warn('详情页未找到新闻，id=', id, '列表为:', list)
    }
  },
  methods: {
    // 打开原文链接（H5/APP 有效，小程序端要看平台支持情况）
    openOrigin() {
      if (!this.news || !this.news.url) return
      // H5 可以用 window.open，小程序/APP 一般用 webview 页面
      // 这里先简单写 H5 逻辑，后续你可以换成内嵌 webview 页面
      // #ifdef H5
      window.open(this.news.url, '_blank')
      // #endif
    }
  }
}
</script>

<style scoped>
.page {
  padding: 30rpx 24rpx 40rpx;
  box-sizing: border-box;
}

.detail-card {
  width: 92%;
  margin: 10rpx auto 0;
  padding: 24rpx 26rpx;
  border-radius: 20rpx;
  background-color: #ffffff;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.06);
}

.detail-title {
  font-size: 32rpx;
  font-weight: 600;
}

.detail-time {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #999999;
  display: block;
}

.detail-source {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #666666;
  display: block;
}

.detail-content {
  margin-top: 16rpx;
  font-size: 28rpx;
  color: #333333;
  line-height: 1.7;
}

.detail-link {
  margin-top: 20rpx;
  font-size: 24rpx;
  color: #007aff;
}

.empty {
  margin-top: 80rpx;
  text-align: center;
  color: #888888;
  font-size: 26rpx;
}
</style>