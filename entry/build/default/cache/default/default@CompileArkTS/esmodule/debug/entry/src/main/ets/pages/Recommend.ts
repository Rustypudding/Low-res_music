if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Recommend_Params {
    swiperList?: string[];
    dailyRecommend?: recommendDailyType[];
    // 推荐歌单数据
    recommendList?: recommendListType[];
}
interface recommendDailyType {
    img: string;
    title: string;
    type: string;
    top: string;
    bottom: string;
}
interface recommendListType {
    img: string;
    title: string;
    count: string;
}
//export导出，使别的组件可以导入使用
export class Recommend extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.swiperList = [
            "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner1.png",
            "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner2.png",
            "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner3.png",
            "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner4.png",
            "http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/banner5.png"
        ];
        this.dailyRecommend = [
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/recommend1.png',
                title: '每日推荐|今天从《不得不爱》听起|私人雷达',
                type: '每日推荐',
                top: '#660000',
                bottom: '#660000'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/recommend2.png',
                title: '从[波西米亚狂想曲]开启无限漫游',
                type: '私人漫游',
                top: '#382E2F',
                bottom: '#382E2F'
            },
            {
                img: 'http://yjy-teach-oss.oss-cn-beijing.aliyuncs.com/HeimaCloudMusic/recommend3.png',
                title: '一首《同桌的你》送给你，回忆那些美好的曾经',
                type: '华语流行',
                top: '#FFC996',
                bottom: '#FFC996'
            }
        ];
        this.recommendList = [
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
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Recommend_Params) {
        if (params.swiperList !== undefined) {
            this.swiperList = params.swiperList;
        }
        if (params.dailyRecommend !== undefined) {
            this.dailyRecommend = params.dailyRecommend;
        }
        if (params.recommendList !== undefined) {
            this.recommendList = params.recommendList;
        }
    }
    updateStateVars(params: Recommend_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
    }
    aboutToBeDeleted() {
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private swiperList: string[];
    private dailyRecommend: recommendDailyType[];
    // 推荐歌单数据
    private recommendList: recommendListType[];
    titleBuilder(title: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(40);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontColor('#fff');
            Text.fontWeight(700);
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777238, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
            Image.width(22);
            Image.fillColor('#fff');
        }, Image);
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.width('100%');
            Column.height('100%');
            Column.padding({ left: 10, right: 10, top: 5, bottom: 5 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.backgroundColor('#003A38');
            Row.border({ radius: 20 });
            Row.padding({ left: 8, right: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777237, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
            Image.width(22);
            Image.fillColor('#817D83');
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '爱如潮水' });
            TextInput.placeholderColor('#817D83');
            TextInput.padding({ left: 5 });
            TextInput.fontColor('#999');
            TextInput.layoutWeight(1);
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777236, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" });
            Image.width('20');
            Image.fillColor('#817D83');
        }, Image);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Swiper.create();
            Swiper.autoPlay(true);
        }, Swiper);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(item);
                    Image.width('100%');
                    Image.border({ radius: 10 });
                }, Image);
            };
            this.forEachUpdateFunction(elmtId, this.swiperList, forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        Swiper.pop();
        this.titleBuilder.bind(this)('每日推荐');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.listDirection(Axis.Horizontal);
            List.height(230);
            List.scrollBar(BarState.Off);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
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
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create();
                            Column.width('40%');
                            Column.border({ radius: 10 });
                            Column.margin({ right: 10 });
                            Column.clip(true);
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.type);
                            Text.width('100%');
                            Text.height(40);
                            Text.backgroundColor(item.top);
                            Text.padding({ left: 5 });
                            Text.fontSize(14);
                            Text.fontColor('#fff');
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Image.create(item.img);
                            Image.width('100%');
                        }, Image);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.title);
                            Text.width('100%');
                            Text.backgroundColor(item.bottom);
                            Text.padding(5);
                            Text.fontSize(14);
                            Text.fontColor('#fff');
                            Text.maxLines(2);
                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        }, Text);
                        Text.pop();
                        Column.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.dailyRecommend, forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        List.pop();
        this.titleBuilder.bind(this)('推荐歌单');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.listDirection(Axis.Horizontal);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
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
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create();
                            Column.width('30%');
                            Column.margin({ right: 10 });
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Stack.create({ alignContent: Alignment.TopStart });
                        }, Stack);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Image.create(item.img);
                            Image.width('100%');
                            Image.height(100);
                            Image.border({ radius: 8 });
                        }, Image);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.count);
                            Text.fontColor('#fff');
                            Text.fontSize(12);
                            Text.fontWeight(700);
                            Text.margin(5);
                        }, Text);
                        Text.pop();
                        Stack.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.title);
                            Text.fontColor('#fff');
                            Text.fontSize(14);
                            Text.width('100%');
                            Text.padding(5);
                            Text.maxLines(2);
                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        }, Text);
                        Text.pop();
                        Column.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.recommendList, forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        List.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
