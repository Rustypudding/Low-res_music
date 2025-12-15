if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
import { Community } from "@normalized:N&&&entry/src/main/ets/pages/Community&";
import { Find } from "@normalized:N&&&entry/src/main/ets/pages/Find&";
import { Mine } from "@normalized:N&&&entry/src/main/ets/pages/Mine&";
import { Recommend } from "@normalized:N&&&entry/src/main/ets/pages/Recommend&";
interface TabClass {
    text: string;
    icon: ResourceStr;
}
// 跳转页面入口函数
export function LayoutBuilder(parent = null) {
    {
        (parent ? parent : this).observeComponentCreation2((elmtId, isInitialRender) => {
            if (isInitialRender) {
                let componentCall = new Layout(parent ? parent : this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Layout.ets", line: 14, col: 3 });
                ViewV2.create(componentCall);
                let paramsLambda = () => {
                    return {};
                };
                componentCall.paramsGenerator_ = paramsLambda;
            }
            else {
                (parent ? parent : this).updateStateVarsOfChildByElmtId(elmtId, {});
            }
        }, { name: "Layout" });
    }
}
class Layout extends ViewV2 {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda, extraInfo) {
        super(parent, elmtId, extraInfo);
        this.currentIndex = 0;
        this.pathStack = new NavPathStack();
        this.tabData = [
            { text: "推荐", icon: { "id": 16777235, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" } },
            { text: "发现", icon: { "id": 16777233, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" } },
            { text: "动态", icon: { "id": 16777232, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" } },
            { text: "我的", icon: { "id": 16777234, "type": 20000, params: [], "bundleName": "com.example.initial_test", "moduleName": "entry" } }
        ];
        this.finalizeConstruction();
    }
    @Local
    currentIndex: number;
    //控制跳转的对象
    pathStack: NavPathStack;
    tabData: TabClass[];
    tabBuilder(item: TabClass, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(item.icon);
            Image.width(24);
            Image.fillColor(this.currentIndex === index ? '#FF00AA' : '#FFFFFF');
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.text);
            Text.fontSize(14);
            Text.fontColor(this.currentIndex === index ? '#FF00AA' : '#FFFFFF');
        }, Text);
        Text.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            NavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Tabs.create({ barPosition: BarPosition.End });
                    Tabs.backgroundColor('#003A38');
                    Tabs.onChange((index: number) => {
                        this.currentIndex = index;
                    });
                    Tabs.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
                }, Tabs);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = (_item, index: number) => {
                        const item = _item;
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            TabContent.create(() => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    If.create();
                                    if (this.currentIndex === 0) {
                                        this.ifElseBranchUpdateFunction(0, () => {
                                            {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    if (isInitialRender) {
                                                        let componentCall = new Recommend(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Layout.ets", line: 46, col: 15 });
                                                        ViewPU.create(componentCall);
                                                        let paramsLambda = () => {
                                                            return {};
                                                        };
                                                        componentCall.paramsGenerator_ = paramsLambda;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                                    }
                                                }, { name: "Recommend" });
                                            }
                                        });
                                    }
                                    else if (this.currentIndex === 1) {
                                        this.ifElseBranchUpdateFunction(1, () => {
                                            {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    if (isInitialRender) {
                                                        let componentCall = new Find(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Layout.ets", line: 48, col: 15 });
                                                        ViewV2.create(componentCall);
                                                        let paramsLambda = () => {
                                                            return {};
                                                        };
                                                        componentCall.paramsGenerator_ = paramsLambda;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                                    }
                                                }, { name: "Find" });
                                            }
                                        });
                                    }
                                    else if (this.currentIndex === 2) {
                                        this.ifElseBranchUpdateFunction(2, () => {
                                            {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    if (isInitialRender) {
                                                        let componentCall = new Community(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Layout.ets", line: 50, col: 15 });
                                                        ViewPU.create(componentCall);
                                                        let paramsLambda = () => {
                                                            return {};
                                                        };
                                                        componentCall.paramsGenerator_ = paramsLambda;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                                    }
                                                }, { name: "Community" });
                                            }
                                        });
                                    }
                                    else if (this.currentIndex === 3) {
                                        this.ifElseBranchUpdateFunction(3, () => {
                                            {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    if (isInitialRender) {
                                                        let componentCall = new Mine(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Layout.ets", line: 52, col: 15 });
                                                        ViewPU.create(componentCall);
                                                        let paramsLambda = () => {
                                                            return {};
                                                        };
                                                        componentCall.paramsGenerator_ = paramsLambda;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                                    }
                                                }, { name: "Mine" });
                                            }
                                        });
                                    }
                                    else {
                                        this.ifElseBranchUpdateFunction(4, () => {
                                        });
                                    }
                                }, If);
                                If.pop();
                            });
                            TabContent.tabBar({ builder: () => {
                                    this.tabBuilder.call(this, item, index);
                                } });
                            TabContent.backgroundColor('#131215');
                            TabContent.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
                        }, TabContent);
                        TabContent.pop();
                    };
                    this.forEachUpdateFunction(elmtId, this.tabData, forEachItemGenFunction, undefined, true, false);
                }, ForEach);
                ForEach.pop();
                Tabs.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/Layout" });
            NavDestination.onReady((context: NavDestinationContext) => {
                this.pathStack = context.pathStack;
            });
        }, NavDestination);
        NavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
(function () {
    if (typeof NavigationBuilderRegister === "function") {
        NavigationBuilderRegister("Layout", wrapBuilder(LayoutBuilder));
    }
})();
