interface recommendDailyType{
  img:string
  title:string
  type:string
  top:string
  bottom:string
}

interface recommendListType{
  img:string
  title:string
  count:string
}

@Component

//export导出，使别的组件可以导入使用
export struct Recommend {
  swiperList: string[] = [
    "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner1.png",
    "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner2.png",
    "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner3.png",
    "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner4.png",
    "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner5.png"
  ]

  dailyRecommend:recommendDailyType[] = [
    {
      img:'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/recommend1.png',
      title:'每日推荐|今天从《不得不爱》听起|私人雷达',
      type:'每日推荐',
      top:'#660000',
      bottom:'#660000'
    },
    {
      img:'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/recommend2.png',
      title:'从[波西米亚狂想曲]开启无限漫游',
      type:'私人漫游',
      top:'#382E2F',
      bottom:'#382E2F'
    },
    {
      img:'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/recommend3.png',
      title:'一首《同桌的你》送给你，回忆那些美好的曾经',
      type:'华语流行',
      top:'#FFC996',
      bottom:'#FFC996'
    }
  ]


// 推荐歌单数据
  recommendList: recommendListType[] = [
    {
      img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/list1.jpg',
      title: '每日推荐 | 今天从《不得不爱》听起 | 私人雷达',
      count: '270.9万'
    },
    {
      img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/list2.jpg',
      title: 'Yasuo和更多好听的 | 华语私人雷达 | 回忆8090',
      count: '476.1万'
    },
    {
      img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/list3.jpg',
      title: 'Trap Remix丨当欧美热单遇上毒性低音',
      count: '186.3万'
    },
    {
      img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/list4.jpg',
      title: '满级人类进化之路必备BGM | 根本停不下来',
      count: '186.3万'
    },
    {
      img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/list5.jpg',
      title: '认真去聆听这个世界的每一分每一秒 (强烈推荐)',
      count: '362.8万'
    }
  ]
  @Builder
  titleBuilder(title:string){
    Row(){
      Text(title)
        .fontColor('#fff')
        .fontWeight(700)
        .layoutWeight(1)
      Image($r('app.media.ic_more'))
        .width(22)
        .fillColor('#fff')
    }
    .width('100%')
    .height(40)
  }
  build() {
    Column({space:10}){
      Row(){
        Image($r('app.media.search'))
          .width(22)
          .fillColor('#817D83')
        TextInput({placeholder:'爱如潮水'})
          .placeholderColor('#817D83')
          .padding({left:5})
          .fontColor('#999')
          .layoutWeight(1)
        Image($r('app.media.scan'))
          .width('20')
          .fillColor('#817D83')
      }
        .width('100%')
        .backgroundColor('#003A38')
        .border({radius:20})
        .padding({left:8,right:8})
      Swiper(){
        ForEach(this.swiperList,(item:string)=>{
          Image(item)
            .width('100%')
            .border({radius:10})
        })
      }
        .autoPlay(true)
      this.titleBuilder('每日推荐')
      List(){
        ForEach(this.dailyRecommend,(item:recommendDailyType)=>{
          ListItem(){
            Column(){
              Text(item.type)
                .width('100%')
                .height(40)
                .backgroundColor(item.top)
                .padding({left:5})
                .fontSize(14)
                .fontColor('#fff')
              Image(item.img)
                .width('100%')
              Text(item.title)
                .width('100%')
                .backgroundColor(item.bottom)
                .padding(5)
                .fontSize(14)
                .fontColor('#fff')
                .maxLines(2)
                .textOverflow({overflow:TextOverflow.Ellipsis})
            }
              .width('40%')
              //.height(200)
              //.backgroundColor(Color.Pink)
              .border({radius:10})
              .margin({right:10})
              .clip(true)
          }
        })
      }
        .listDirection(Axis.Horizontal)
        .height(230)
      .scrollBar(BarState.Off)
      this.titleBuilder('推荐歌单')
      List(){
        ForEach(this.recommendList,(item:recommendListType) => {
          ListItem(){
            Column(){
              Stack({alignContent:Alignment.TopStart}){
                Image(item.img)
                  .width('100%')
                  .height(100)
                  .border({radius:8})
                Text(item.count)
                  .fontColor('#fff')
                  .fontSize(12)
                  .fontWeight(700)
                  .margin(5)
              }
              Text(item.title)
                .fontColor('#fff')
                .fontSize(14)
                .width('100%')
                .padding(5)
                .maxLines(2)
                .textOverflow({overflow:TextOverflow.Ellipsis})
            }
              .width('30%')
              .margin({right:10})
          }
        })
      }
        .listDirection(Axis.Horizontal)
    }
      .width('100%')
      .height('100%')
      .padding({left:10,right:10,top:5,bottom:5})
  }
}