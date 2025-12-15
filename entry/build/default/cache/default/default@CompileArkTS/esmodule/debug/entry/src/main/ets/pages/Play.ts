if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
import { GlobalMusic } from "@normalized:N&&&entry/src/main/ets/models/gloalMusic&";
import type { SongItemType } from "../models/music";
import { AppStorageV2 } from "@ohos:arkui.StateManagement";
import { playerManager } from "@normalized:N&&&entry/src/main/ets/utils/AvPlayerManager&";
// 跳转页面入口函数
export function PlayBuilder(parent = null) {
    {
        (parent ? parent : this).observeComponentCreation2((elmtId, isInitialRender) => {
            if (isInitialRender) {
                let componentCall = new Play(parent ? parent : this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Play.ets", line: 9, col: 3 });
                ViewV2.create(componentCall);
                let paramsLambda = () => {
                    return {};
                };
                componentCall.paramsGenerator_ = paramsLambda;
            }
            else {
                (parent ? parent : this).updateStateVarsOfChildByElmtId(elmtId, {});
            }
        }, { name: "Play" });
    }
}
class Play extends ViewV2 {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda, extraInfo) {
        super(parent, elmtId, extraInfo);
        this.panelHeight = '0%';
        this.panelOpacity = 0;
        this.pathStack = new NavPathStack();
        this.songs = [
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/0.jpg',
                name: '直到世界的尽头',
                author: 'WANDS',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/0.m4a',
                id: '0000'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/1.jpg',
                name: '画',
                author: '赵磊',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/1.mp3',
                id: '0001'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/2.jpg',
                name: 'Sweet Dreams',
                author: 'TPaul Sax / Eurythmics',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/2.mp3',
                id: '0002'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/3.jpg',
                name: '奢香夫人',
                author: '凤凰传奇',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/3.m4a',
                id: '0003'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/4.jpg',
                name: '空心',
                author: '光泽',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/4.mp3',
                id: '0004'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/5.jpg',
                name: '反转地球',
                author: '潘玮柏',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/5.mp3',
                id: '0005'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/6.jpg',
                name: 'No.9',
                author: 'T-ara',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/6.m4a',
                id: '0006'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/7.jpg',
                name: '孤独',
                author: 'G.E.M.邓紫棋',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/7.m4a',
                id: '0007'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/8.jpg',
                name: 'Lose Control',
                author: 'Hedley',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/8.m4a',
                id: '0008'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/9.jpg',
                name: '倩女幽魂',
                author: '张国荣',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/9.m4a',
                id: '0009'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/10.jpg',
                name: '北京北京',
                author: '汪峰',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/10.m4a',
                id: '0010'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/11.jpg',
                name: '苦笑',
                author: '汪苏泷',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/11.mp3',
                id: '0011'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/12.jpg',
                name: '一生所爱',
                author: '卢冠廷 / 莫文蔚',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/12.m4a',
                id: '0012'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/13.jpg',
                name: '月半小夜曲',
                author: '李克勤',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/13.mp3',
                id: '0013'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/14.jpg',
                name: 'Rolling in the Deep',
                author: 'Adele',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/14.m4a',
                id: '0014'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/15.jpg',
                name: '海阔天空',
                author: 'Beyond',
                url: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/15.m4a',
                id: '0015'
            }
        ];
        this.playState = AppStorageV2.connect(GlobalMusic, 'SONG_KEY', () => new GlobalMusic())!;
        this.finalizeConstruction();
    }
    @Local
    panelHeight: string;
    @Local
    panelOpacity: number;
    pathStack: NavPathStack;
    songs: SongItemType[];
    // 当前播放的歌曲
    @Local
    playState: GlobalMusic;
    deleteButton(index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('删除');
            Button.backgroundColor('#ec5c87');
            Button.fontColor('#fff');
            Button.width(80);
            Button.height('100%');
            Button.type(ButtonType.Normal);
            Button.onClick(() => {
                playerManager.removeSong(index);
                this.pathStack.pop();
            });
        }, Button);
        Button.pop();
    }
    number2time(number: number) {
        // 毫秒 → 秒 → 分+秒; 先判断是否大于1分钟
        if (number > 60 * 1000) {
            const s = Math.floor(number / 1000 % 60);
            const m = Math.floor(number / 1000 / 60);
            const second = s.toString().padStart(2, '0');
            const minute = m.toString().padStart(2, '0');
            return minute + ':' + second;
        }
        else {
            const s = Math.floor(number / 1000 % 60);
            const second = s.toString().padStart(2, '0');
            return '00:' + second;
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            NavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.Bottom });
                    Stack.width('100%');
                    Stack.height('100%');
                    Stack.backgroundColor(Color.Transparent);
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 播放
                    Stack.create();
                    // 播放
                    Stack.width('100%');
                    // 播放
                    Stack.height('100%');
                    // 播放
                    Stack.backgroundColor(Color.Transparent);
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 变色背景
                    Image.create(this.playState.img);
                    // 变色背景
                    Image.width('100%');
                    // 变色背景
                    Image.height('100%');
                    // 变色背景
                    Image.blur(1000);
                    // 变色背景
                    Image.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 内容
                    Column.create();
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // //   播放界面
                    Column.create();
                    // //   播放界面
                    Column.layoutWeight(1);
                    // //   播放界面
                    Column.width('100%');
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 图片
                    Stack.create({ alignContent: Alignment.Top });
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.margin({
                        top: 50
                    });
                    Row.width('90%');
                    Row.aspectRatio(1);
                    Row.justifyContent(FlexAlign.Center);
                    Row.padding(24);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.backgroundImage({ "id": 16777241, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Row.backgroundImageSize(ImageSize.Cover);
                    Row.justifyContent(FlexAlign.Center);
                    Row.width('100%');
                    Row.borderRadius(400);
                    Row.clip(true);
                    Row.aspectRatio(1);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(this.playState.img);
                    Image.width('70%');
                    Image.borderRadius(400);
                }, Image);
                Row.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 唱针
                    Image.create({ "id": 16777251, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Context.animation({
                        duration: 500
                    });
                    // 唱针
                    Image.width(200);
                    // 唱针
                    Image.aspectRatio(1);
                    // 唱针
                    Image.rotate({
                        angle: -55,
                        centerX: 100,
                        centerY: 30
                    });
                    Context.animation(null);
                }, Image);
                // 图片
                Stack.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 歌曲信息
                    Stack.create();
                    // 歌曲信息
                    Stack.layoutWeight(1);
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 第一个
                    Column.create({ space: 8 });
                    // 第一个
                    Column.layoutWeight(1);
                    // 第一个
                    Column.justifyContent(FlexAlign.Center);
                    // 第一个
                    Column.zIndex(1);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.playState.name);
                    Text.fontSize(28);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor('#4bb0c4');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.playState.author);
                    Text.fontSize(18);
                    Text.fontColor('#4bb0c4');
                }, Text);
                Text.pop();
                // 第一个
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 第二个
                    Column.create({ space: 8 });
                    // 第二个
                    Column.layoutWeight(1);
                    // 第二个
                    Column.justifyContent(FlexAlign.Center);
                    // 第二个
                    Column.zIndex(2);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.playState.name);
                    Text.fontSize(28);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor('#ec5c87');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.playState.author);
                    Text.fontSize(18);
                    Text.fontColor('#ec5c87');
                }, Text);
                Text.pop();
                // 第二个
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 第三个
                    Column.create({ space: 8 });
                    // 第三个
                    Column.layoutWeight(1);
                    // 第三个
                    Column.justifyContent(FlexAlign.Center);
                    // 第三个
                    Column.zIndex(3);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.playState.name);
                    Text.fontSize(28);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(Color.White);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.playState.author);
                    Text.fontSize(18);
                    Text.fontColor(Color.White);
                }, Text);
                Text.pop();
                // 第三个
                Column.pop();
                // 歌曲信息
                Stack.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 操作
                    Row.create();
                    // 操作
                    Row.width('100%');
                    // 操作
                    Row.justifyContent(FlexAlign.SpaceAround);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Badge.create({ value: '99+', style: { badgeSize: 12, badgeColor: '#45CCCCCC' } });
                }, Badge);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777245, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.fillColor(Color.White);
                    Image.width(24);
                }, Image);
                Badge.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Badge.create({ value: '10W', style: { badgeSize: 12, badgeColor: '#45cccccc' } });
                }, Badge);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777243, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.fillColor(Color.White);
                    Image.width(18);
                }, Image);
                Badge.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Badge.create({ value: 'hot', style: { badgeSize: 12, badgeColor: '#a8ff3131' } });
                }, Badge);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777240, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.fillColor(Color.White);
                    Image.width(24);
                }, Image);
                Badge.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Badge.create({ value: 'vip', style: { badgeSize: 12, badgeColor: '#b7efd371' } });
                }, Badge);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777244, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.fillColor(Color.White);
                    Image.width(24);
                }, Image);
                Badge.pop();
                // 操作
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 播放
                    Column.create();
                    // 播放
                    Column.width('100%');
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 进度条
                    Row.create({ space: 4 });
                    // 进度条
                    Row.width('100%');
                    // 进度条
                    Row.padding(24);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.number2time(this.playState.time));
                    Text.fontSize(12);
                    Text.fontColor(Color.White);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Slider.create({
                        value: this.playState.time,
                        min: 0,
                        max: this.playState.duration
                    });
                    Slider.layoutWeight(1);
                    Slider.blockColor(Color.White);
                    Slider.selectedColor(Color.White);
                    Slider.trackColor('#ccc5c5c5');
                    Slider.trackThickness(2);
                    Slider.onChange((value) => {
                        playerManager.seekPlay(value);
                    });
                }, Slider);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.number2time(this.playState.duration));
                    Text.fontSize(12);
                    Text.fontColor(Color.White);
                }, Text);
                Text.pop();
                // 进度条
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 切换
                    Row.create();
                    // 切换
                    Row.width('100%');
                    // 切换
                    Row.padding({
                        bottom: 24
                    });
                    // 切换
                    Row.justifyContent(FlexAlign.SpaceAround);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.playState.playMode === 'auto') {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create({ "id": 16777239, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                                Image.fillColor(Color.White);
                                Image.width(30);
                                Image.onClick(() => {
                                    this.playState.playMode = 'random';
                                });
                            }, Image);
                        });
                    }
                    else if (this.playState.playMode === 'random') {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create({ "id": 16777253, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                                Image.fillColor(Color.White);
                                Image.width(30);
                                Image.onClick(() => {
                                    this.playState.playMode = 'repeat';
                                });
                            }, Image);
                        });
                    }
                    else if (this.playState.playMode === 'repeat') {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create({ "id": 16777254, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                                Image.fillColor(Color.White);
                                Image.width(30);
                                Image.onClick(() => {
                                    this.playState.playMode = 'auto';
                                });
                            }, Image);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(3, () => {
                        });
                    }
                }, If);
                If.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777249, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.fillColor(Color.White);
                    Image.width(30);
                    Image.onClick(() => {
                        playerManager.prevPlay();
                    });
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 播放按钮
                    Image.create(this.playState.isPlay ? { "id": 16777247, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" } : { "id": 16777248, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    // 播放按钮
                    Image.fillColor(Color.White);
                    // 播放按钮
                    Image.width(50);
                    // 播放按钮
                    Image.onClick(() => {
                        this.playState.isPlay ? playerManager.paused() : playerManager.singPlay(this.playState.playList[this.playState.playIndex]);
                    });
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 下一首
                    Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    // 下一首
                    Image.fillColor(Color.White);
                    // 下一首
                    Image.width(30);
                    // 下一首
                    Image.onClick(() => {
                        playerManager.nextPlay();
                    });
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 播放列表
                    Image.create({ "id": 16777250, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    // 播放列表
                    Image.fillColor(Color.White);
                    // 播放列表
                    Image.width(30);
                    // 播放列表
                    Image.onClick(() => {
                        this.panelHeight = '50%';
                        this.panelOpacity = 1;
                    });
                }, Image);
                // 切换
                Row.pop();
                // 播放
                Column.pop();
                // //   播放界面
                Column.pop();
                // 内容
                Column.pop();
                // 播放
                Stack.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 列表
                    Column.create();
                    Context.animation({
                        duration: 300
                    });
                    // 列表
                    Column.height(this.panelHeight);
                    Context.animation(null);
                    // 列表
                    Column.backgroundColor('#ff353333');
                    // 列表
                    Column.opacity(this.panelOpacity);
                    // 列表
                    Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM]);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.layoutWeight(1);
                    Column.onClick(() => {
                        this.panelHeight = '0%';
                        this.panelOpacity = 0;
                    });
                }, Column);
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.height(400);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.backgroundColor('#ff353333');
                    Row.padding(8);
                    Row.border({
                        width: { bottom: 1 },
                        color: '#12ec5c87'
                    });
                    Row.borderRadius({
                        topLeft: 4,
                        topRight: 4
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width(50);
                    Row.aspectRatio(1);
                    Row.justifyContent(FlexAlign.Center);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777248, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.width(20);
                    Image.fillColor('#ff5186');
                }, Image);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 8 });
                    Row.layoutWeight(1);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(`播放列表 (${this.playState.playList.length})`);
                    Text.fontColor(Color.White);
                    Text.fontSize(14);
                }, Text);
                Text.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777242, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                    Image.fillColor('#ffa49a9a');
                    Image.width(24);
                    Image.height(24);
                    Image.margin({ right: 16 });
                    Image.onClick(() => {
                        this.panelHeight = '0%';
                        this.panelOpacity = 0;
                    });
                }, Image);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 播放列表
                    List.create();
                    // 播放列表
                    List.layoutWeight(1);
                    // 播放列表
                    List.backgroundColor('#ff353333');
                }, List);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = (_item, index: number) => {
                        const item = _item;
                        {
                            const itemCreation = (elmtId, isInitialRender) => {
                                ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                itemCreation2(elmtId, isInitialRender);
                                if (!isInitialRender) {
                                    ListItem.pop();
                                }
                                ViewStackProcessor.StopGetAccessRecording();
                            };
                            const itemCreation2 = (elmtId, isInitialRender) => {
                                ListItem.create(deepRenderFunction, true);
                                ListItem.swipeAction({
                                    end: this.deleteButton.bind(this, index)
                                });
                                ListItem.border({
                                    width: { bottom: 1 },
                                    color: '#12ec5c87'
                                });
                            };
                            const deepRenderFunction = (elmtId, isInitialRender) => {
                                itemCreation(elmtId, isInitialRender);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.alignItems(VerticalAlign.Center);
                                    Row.onClick(() => {
                                        playerManager.singPlay(item);
                                    });
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.width(50);
                                    Row.aspectRatio(1);
                                    Row.justifyContent(FlexAlign.Center);
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create((index + 1).toString());
                                    Text.fontColor('#ffa49a9a');
                                }, Text);
                                Text.pop();
                                Row.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    // 列表
                                    Row.create({ space: 10 });
                                    // 列表
                                    Row.layoutWeight(1);
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create();
                                    Column.layoutWeight(1);
                                    Column.alignItems(HorizontalAlign.Start);
                                    Column.justifyContent(FlexAlign.Center);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(item.name);
                                    Text.fontSize(14);
                                    Text.fontColor('#ffa49a9a');
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(item.author);
                                    Text.fontSize(12);
                                    Text.fontColor(Color.Gray);
                                }, Text);
                                Text.pop();
                                Column.pop();
                                // 列表
                                Row.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Image.create({ "id": 16777238, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
                                    Image.width(24);
                                    Image.height(24);
                                    Image.margin({ right: 16 });
                                    Image.fillColor(Color.Gray);
                                }, Image);
                                Row.pop();
                                ListItem.pop();
                            };
                            this.observeComponentCreation2(itemCreation2, ListItem);
                            ListItem.pop();
                        }
                    };
                    this.forEachUpdateFunction(elmtId, this.playState.playList, forEachItemGenFunction, undefined, true, false);
                }, ForEach);
                ForEach.pop();
                // 播放列表
                List.pop();
                Column.pop();
                // 列表
                Column.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/Play" });
            NavDestination.onReady((context: NavDestinationContext) => {
                this.pathStack = context.pathStack;
            });
            NavDestination.hideTitleBar(true);
        }, NavDestination);
        NavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
(function () {
    if (typeof NavigationBuilderRegister === "function") {
        NavigationBuilderRegister("Play", wrapBuilder(PlayBuilder));
    }
})();
