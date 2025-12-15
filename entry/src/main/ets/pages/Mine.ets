interface ImageAssets {
  background: ResourceStr;
  logo: ResourceStr;
}

interface AccountInfo {
  label: string;
  value: string;
}

interface ProfileInfo {
  appName: string;
  userBase: string;
  account: AccountInfo[];
}

//export导出，使别的组件可以导入使用
@Component
export struct Mine {
  private assets: ImageAssets = {
    background: $r('app.media.bbback'),
    logo: $r('app.media.newicon2')
  };

  private profile: ProfileInfo = {
    appName: '我是北邮人',
    userBase: '00后  双子座  北京  歌龄:18年',
    account: [
      { label: '关注', value: '1' },
      { label: '粉丝', value: '100万' },
      { label: '赞', value: '1.67亿' }
    ]
  };

  build() {
    Column() {
      Stack({ alignContent: Alignment.Bottom }) {
        Image(this.assets.background)
          .width('100%')
          .height('100%')
          .objectFit(ImageFit.Cover);
        Column({ space: 16 }) {
          Image(this.assets.logo)
            .width(96)
            .height(96)
            .borderRadius(16);
        }
        .align(Alignment.Bottom)
        .padding({ bottom: 28 });
      }
      .width('100%')
      .layoutWeight(7);

      Column({ space: 14 }) {
        Text(this.profile.appName)
          .fontSize(24)
          .fontWeight(FontWeight.Bold)
          .fontColor(Color.White);
        Text(this.profile.userBase)
          .fontSize(14)
          .fontColor(Color.White);
        Row({ space: 32 }) {
          ForEach(this.profile.account, (item: AccountInfo, index: number) => {
            Column({ space: 4 }) {
              Text(item.value)
                .fontSize(18)
                .fontWeight(FontWeight.Medium)
                .fontColor(Color.White);
              Text(item.label)
                .fontSize(12)
                .fontColor(Color.White);
            }
            .alignItems(HorizontalAlign.Start);
          });
        }
      }
      .layoutWeight(3)
      .width('100%')
      .padding({ left: 24, right: 24, top: 18, bottom: 24 })
      .backgroundColor(Color.Black);
    }
    .width('100%')
    .height('100%')
    .backgroundColor(Color.Black)
    .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
  }
}