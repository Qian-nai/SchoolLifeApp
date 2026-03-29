<template>
	<view>
		<!-- 获取失败-->
		<view v-if="errorWangPengChao" class="error-box">
			<text class="error-text">{{ errorWangPengChao }}</text>
			<button size="mini" type="warn" class="retry-btn" @click="getNewsListWangPengChao">重新获取</button>
		</view>

		<!-- 新闻列表-->
		<view class="news-item" v-for="item in newsListWangPengChao" :key="item.id"
			@click="goNewsDetailWangPengChao(item.id)">
			<view class="news-title">{{ item.title }}</view>
			<view class="news-meta">
				<text class="news-category">{{ item.category }}</text>
				<text class="news-time">{{ item.time }}</text>
				<text class="news-author">{{item.brief}}</text>
			</view>
			<view class="news-summary">{{ item.summary }}</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				newsListWangPengChao: [],
				// 错误信息
				errorWangPengChao: ''
			}
		},
		onLoad() {
			this.getNewsListWangPengChao();
		},
		methods: {
			getNewsListWangPengChao() {

				this.errorWangPengChao = ''

				uni.request({
					url: 'https://orz.ai/api/v1/dailynews/?platform=baidu',
					method: 'GET',
					data: {
						_limit: 10
					},
					success: (res) => {
						console.log('完整返回对象:', res)
						console.log('res.data 类型:', typeof res.data)
						console.log('res.data 内容:', res.data)
						const raw = res.data && res.data.data
						this.newsListWangPengChao = raw.map((item, index) => ({
							id: index,
							title: item.title,
							time: item.publish_time,
							brief: item.source,
							content: item.content,
							url: item.url
						}))
						uni.setStorageSync('newsListWangPengChao', this.newsListWangPengChao)
						console.log('新闻列表获取成功:', res.data);
					},
					fail: (err) => {
						console.error('新闻列表获取失败:', err);
						this.errorWangPengChao = '新闻获取失败，请检查网络后重试';
					}
				});
			},
			// 跳转到新闻详情页
			goNewsDetailWangPengChao(id) {
				// uni.navigateTo({
				// 	url: '/pages/newsRES23057/newsDetailRES23057',
				// 	success: (res) => {
				// 		// 把当前新闻对象传给详情页
				// 		res.eventChannel.emit('newsDataWangPengChao', item)
				// 	}
				// })
				console.log('点击的 id:', id, typeof id)
				uni.navigateTo({
					url: `/pages/newsRES23057/newsDetailRES23057?id=${id}`
				})
			}
		}
	}
</script>


<style>
	.news-item {
		padding: 20rpx;
		border-bottom: 1rpx solid #e0e0e0;
	}

	.news-title {
		margin-left: 15rpx;
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}

	.news-meta {
		font-size: 24rpx;
		color: #888888;
		margin-bottom: 10rpx;
	}

	.news-meta text {
		margin-right: 20rpx;
	}

	.news-summary {
		font-size: 28rpx;
		color: #333333;
	}

	.error-box {
		padding: 20rpx;
		margin: 20rpx;
		border-radius: 16rpx;
		background-color: #fff3f3;
		border: 1rpx solid #ffccc7;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.error-text {
		font-size: 26rpx;
		color: #ff4d4f;
		margin-right: 20rpx;
	}

	.retry-btn {
		margin-left: 20rpx;

	}
</style>