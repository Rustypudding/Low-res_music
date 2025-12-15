import { Community } from "./Community";
import { Find } from "./Find";
import { Mine } from "./Mine";
import { Recommend } from "./Recommend";

interface TabClass{
  text:string
  icon:ResourceStr
}

// 跳转页面入口函数
@Builder
export function LayoutBuilder() {
  Layout();
}

@ComponentV2
struct Layout {
  @Local currentIndex: number=0
  //控制跳转的对象
  pathStack: NavPathStack = new NavPathStack();
  tabData: TabClass[]=[
    {text:"推荐",icon:$r('app.media.recommend')},
    {text:"发现",icon:$r('app.media.discovery')},
    {text:"动态",icon:$r('app.media.community')},
    {text:"我的",icon:$r('app.media.mine')}
  ]

  @Builder tabBuilder (item : TabClass, index: number) {
    Column({space:5 }){
      Image(item.icon)
        .width(24)
        .fillColor(this.currentIndex === index?'#FF00AA':'#FFFFFF')
      Text(item.text)
        .fontSize(14)
        .fontColor(this.currentIndex === index?'#FF00AA':'#FFFFFF')
    }
  }

  build() {
    NavDestination() {
      Tabs({barPosition:BarPosition.End}){
        ForEach(this.tabData,(item:TabClass,index:number)=>{
          TabContent(){
            if(this.currentIndex===0){
              Recommend()
            }else if(this.currentIndex===1){
              Find()
            }else if(this.currentIndex===2){
              Community()
            }else if(this.currentIndex===3){
              Mine()
            }
          }
          .tabBar(this.tabBuilder(item,index))
          .backgroundColor('#131215')
          .expandSafeArea([SafeAreaType.SYSTEM],[SafeAreaEdge.TOP,SafeAreaEdge.BOTTOM])
        })
      }
      .backgroundColor('#003A38')
      .onChange((index: number) => {
        this.currentIndex=index
      })
      .expandSafeArea([SafeAreaType.SYSTEM],[SafeAreaEdge.TOP,SafeAreaEdge.BOTTOM])
    }
    //.title('Layout')
    .onReady((context: NavDestinationContext) => {
      this.pathStack = context.pathStack;
    })
  }
}