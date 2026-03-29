<template>
  <view class="profile-page">
    <view class="avatar-area" @click="chooseAvatarWangPengChao">
      <image
        class="avatar-image"
        :src="avatarWangPengChao || defaultAvatarWangPengChao"
        mode="aspectFill"
      ></image>
      <text class="avatar-tip">点击更换头像</text>
    </view>

    <view class="field">
      <text class="label">昵称</text>
      <input
        class="input"
        placeholder="请输入昵称"
        v-model="usernameWangPengChao"
      />
    </view>

    <view class="field">
      <text class="label">个人简介</text>
      <textarea
        class="textarea"
        placeholder="请输入个人简介（兴趣爱好、专业等）"
        v-model="bioWangPengChao"
        auto-height
      ></textarea>
    </view>

    <button class="save-button" type="primary" @click="saveProfileWangPengChao">保存资料</button>

    <button class="logout-button" @click="logoutWangPengChao">退出登录</button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      usernameWangPengChao: '',
      avatarWangPengChao: '',
      bioWangPengChao: '',
      defaultAvatarWangPengChao: '/static/app/app图标.png'
    }
  },
  onLoad() {
    // 页面加载时，从本地读取用户资料
    try {
      const stored = uni.getStorageSync('profileWangPengChao')
      if (stored) {
        this.usernameWangPengChao = stored.usernameWangPengChao || ''
        this.avatarWangPengChao = stored.avatarWangPengChao || ''
        this.bioWangPengChao = stored.bioWangPengChao || ''
      }
    } catch (e) {
      console.error('读取本地用户资料失败 WangPengChao:', e)
    }
  },
  methods: {
    // 选择头像
    chooseAvatarWangPengChao() {
      uni.chooseImage({
        count: 1,
        sourceType: ['album', 'camera'],
        success: (res) => {
          if (res.tempFilePaths && res.tempFilePaths.length > 0) {
            this.avatarWangPengChao = res.tempFilePaths[0]
          }
        }
      })
    },

    // 保存资料到本地
    saveProfileWangPengChao() {
      const data = {
        usernameWangPengChao: this.usernameWangPengChao,
        avatarWangPengChao: this.avatarWangPengChao,
        bioWangPengChao: this.bioWangPengChao
      }
      try {
        uni.setStorageSync('profileWangPengChao', data)
        uni.showToast({
          title: '保存成功',
          icon: 'success'
        })
      } catch (e) {
        console.error('保存本地用户资料失败 WangPengChao:', e)
        uni.showToast({
          title: '保存失败',
          icon: 'none'
        })
      }
    },

    logoutWangPengChao() {
      // 退出登录
      uni.showToast({
        title: '已退出登录',
        icon: 'success'
      })
      uni.reLaunch({
        url: '/pages/loginRES23057/loginRES23057'
      })
    }
  }
}
</script>

<style>
  .profile-page {
    padding: 40rpx;
  }
  .avatar-area {
    align-items: center;
    justify-content: center;
    margin-bottom: 40rpx;
  }
  .avatar-image {
    width: 160rpx;
    height: 160rpx;
    border-radius: 80rpx;
    background-color: #f5f5f5;
  }
  .avatar-tip {
    margin-top: 16rpx;
    font-size: 24rpx;
    color: #888;
    text-align: center;
  }
  .field {
    margin-bottom: 30rpx;
  }
  .label {
    font-size: 26rpx;
    margin-bottom: 10rpx;
    display: block;
    color: #333;
  }
  .input {
    width: 100%;
    padding: 20rpx;
    border-radius: 10rpx;
    border: 1rpx solid #cccccc;
    font-size: 28rpx;
  }
  .textarea {
    width: 100%;
    min-height: 120rpx;
    padding: 20rpx;
    border-radius: 10rpx;
    border: 1rpx solid #cccccc;
    font-size: 28rpx;
  }
  .save-button {
    margin-top: 10rpx;
    width: 100%;
    padding: 20rpx;
    border-radius: 10rpx;
    font-size: 28rpx;
  }
  .logout-button {
    margin-top: 30rpx;
    width: 100%;
    padding: 20rpx;
    background-color: #ff4d4f;
    color: #ffffff;
    border: none;
    border-radius: 10rpx;
    font-size: 28rpx;
  }
</style>
