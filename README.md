# 金桃 · 凉州之战

## 试玩与模型查看

双击项目根目录的 **金桃·凉州之战.html**，用支持 WebGL 2 的 Chrome 或 Edge 打开。文件内置模型、贴图、音乐逻辑和字体，可单独复制、离线运行。根目录的英文 index.html 是开发入口。

单独打开 **金桃·造型鉴赏.html** 可近看十组游戏模型。左右方向键切换，拖动旋转，滚轮或双指缩放。可暂停舞狮、骑士和傀儡动作。模型来自游戏源码，查看页使用独立的展示灯光与转台。两辆货车与青鞘匕首为静态模型。

本版从序章「岁丰时泰」的阿了家小院延伸到市城、胡城与算城。莫潘从射位开始。六箭依次射向中、左、右、中、右、左三面靶。金点表示当前拉力和横风下的预计落点，白圈表示瞄准方向。前两箭熟悉拉力，后四箭需要主动微调。每箭最高五环。结算后选「收弓赴约」和「去市城」，也可以在标题直接选「市城赴约」。最佳成绩只尝试保存在当前浏览器，浏览器限制本地存储时仍可游玩。

| 操作 | 效果 |
| --- | --- |
| WASD 或方向键 | 走动。靠近箭架、长凳或屋门后按 E 查看 |
| 按住鼠标右键并移动 | 拉弓、瞄准。须站在地面的朱框内 |
| 松右键或按左键 | 撒放。也支持单独按住左键再松开 |
| 空格加方向键 | 按住空格拉弓，微调后松开 |
| Shift | 屏息，最长四秒。放下弓恢复 |
| R、Esc | 重新训练、暂停。在暂停菜单里可切换精细画面与轻量画面 |
| 触屏横向 | 左下摇杆行走，按住右下拉弓键拖动，松开撒放。以桌面浏览器为主要测试平台 |

v0.8 在武具摊增加大马士革匕首特写。赠刀后，伊嗣腰间会出现与莫潘相同的青鞘匕首。巡游先展示五方狮阵，再移近黄狮。若系统偏好减少动态效果，巡游会保持全景。开启声音可以听到鼓点由伴舞转为警报。

v0.7 默认开启景深、辉光和阴影调色。市城对话、五狮巡游、守城和对决分别设置清晰范围。轻量模式跳过全屏后期处理，仍保留人物动作、投影、灯笼和战斗预警。若浏览器允许本地存储，会在同一路径下记住选择。

## 改编与范围

依据两组设计讨论的网页版首版范围，保留 3D 环境、八向像素角色、透视跟随镜头、风力、拉弓与五环反馈。小说原稿开篇的「吐半口气」和翟嫂、欢儿、伊嗣的段落是开场与收尾依据。院里三段可调查文字、六箭流程、训练服和弓的外观为本版改编。标题图为内置图像工具生成的凉州印象，提示词见 art/cover-prompt.txt。配乐用 Web Audio 合成，取关卡案「相见」上行动机做短变奏。

v0.2 已制作市城街道、酒肆、武具摊、五方狮子舞、狮变奔逃、胡城门与小院去留。按金色标记前往各处，E 查看，点对白或按空格推进。按住 S 或向下跑，左右跟紧伊嗣，金线变红时会消耗气力。失败后可重试或跟随离开。赠刀和去算城贴近原著，放下匕首及留守是改编分支。对话和内心独白有节选和改写。v0.3 将两条路线接到算城与战后结局。留守线先护送居民，伊嗣和玛纳提供援护。赠刀会在此路线多抵挡一次伤害。该段属于改编。当前无远端仓库或线上服务。桌面原稿、出版书、策划案和对话均不随游戏分发。

## 市城与巡游

标题选「市城赴约」。穿过拒马，西侧酒肆有柘枝舞。酒肆与武具摊之间，两侧各有一条通巷。绕到车后，靠近后按 E 或点「查看」，可读西巷粮车、东巷陶罐两段新增的改编见闻。沿原路或从车的另一侧回主街。两段都可跳过，不改变赠刀与去留的结果。

五方狮子使用程序生成的分件模型。入场后可看到眉眼、下颌、抬爪和起跳。战鼓打乱各自节拍后进入牵手奔逃。市民按各自的节奏和路径行动，伊嗣沿莫潘走过的路追随。

## 算城守卫战

可从标题「算城守卫」直接体验独自出城路线，或从小院和市城连玩。每段战斗前可点对白或按 E 继续，Esc 暂停。守备耗尽可从本阶段重试。

1. 布阵时根据来敌安排弩兵、陌刀团和长枪团。匹配可增加守备。
2. 等指针进入金色区间按空格断索。随后用 A、D 或点垛口避开炮击。
3. 向亮起的路放箭，城墙崩塌后操作傀儡挥刀。转入火攻后每路重骑需连射两发。可用 1、2、3 直接操作三路。
4. 用鼠标、方向键或触屏对准金圈，按住再松开左键或空格。Shift 屏息。擦过肩甲后等到五十步，看清来人再扣悬刀。
5. 狼纛倒下后，骑兵撤离。陈持弓赶到，蹲下与莫潘对视。故事已连通，战术、模型和演出仍为原型。待办见《美术与关卡精修清单.md》。

## 开发与验证

在项目根目录运行。使用本机 Node.js 26 和 npm，缓存落在 .cache/npm。本机已有依赖，干净检出时先运行 npm.cmd ci。

```powershell
npm.cmd run dev
npm.cmd test
npm.cmd run build
node tests/play.cjs
node tests/play.cjs msedge
node tests/hold.cjs
node tests/city.cjs
node tests/city.cjs msedge
node tests/battle.cjs
node tests/battle.cjs chrome --retry
```

开发服务仅绑定本机。构建执行 TypeScript 检查，生成 dist/index.html 和根目录同内容的中文名文件。浏览器测试使用已安装的 Chrome / Edge，验证移动、离开射位、窗口缩放、鼠标撒放、屏息、六箭、结算、剧情、重练和返回标题，检查页面报错与外网请求。中间截图在 .work。物理测试在 tests/physics.test.mjs。

- src/main.ts 管理菜单、输入、射击阶段、对白和计分。src/style.css 使用 16∶9 容器单位。
- src/yard.ts 加载场景、角色和三维箭矢，src/bow.ts 构造近景弓。src/music.ts 管理合成器。
- src/physics.ts 使用独立的简化弹道和静态碰撞，未启用通用物理引擎。箭质量 0.035 kg，初速分 25、30、35 m/s，风速 ±3 m/s。为短靶道的操作手感放大横风效应。每秒积分 240 步，按靶面交点算环。此模型只用于游戏。

## v0.8 源码导览

- src/bazaar.ts 制作市城彩绸、花盆、啄米的麻雀和巡游纸花。src/dagger.ts 提供武具摊近景与鉴赏页共用的匕首模型，刀身水波纹在浏览器内生成。

- src/archeryArt.ts 生成布面箭靶纹样，src/craft.ts 构造城门、粮车、陶罐、路面、拒马和旌旗。src/scenery.ts 提供灯笼、绳索、圆环与锥台等共用几何体。
- src/lion.ts 控制五方狮子造型和动作。src/market.ts、src/district.ts、src/festival.ts 分别构造商铺、调度巡游和处理交互。tests/city.cjs 中 Chrome 验证赠刀、佩刀与黄狮特写。Edge 验证放回匕首、两段支巷对白和减少动态效果时的全景。
- src/actors.ts 绘制人物，src/motion.ts 按实际位移选朝向和步态，src/companion.ts 管理街道碰撞和同伴跟随。tests/market.test.mjs 覆盖两侧绕行、贴墙和障碍。
- src/war.ts 管理算城各阶段和重试。src/front.ts 串联场景、动作与镜头。src/rampart.ts 构造街屋、城门、铺装和晚霞。src/siege.ts 管理骑兵、炮车、坍塌、狼纛与火光。src/charge.ts 根据路程求马蹄位置和腿部角度，tests/charge.test.mjs 检查站立、支撑期与离地高度。
- src/automaton.ts 构造瓷甲、动力机构、陌刀与独立关节。src/scenery.ts 合并静态几何体以减少绘制次数。

## 美术工作流

| 源文件 | 工具 | 运行资源 |
| --- | --- | --- |
| art/Courtyard-v6.blend | Blender，小院建筑、训练器材、树冠和地被 | assets/yard-v6.gz |
| art/Figures-v8.blend | Blender，十组分件静态造型共 115 个网格对象 | 从网页模型单向导出。游戏动画与装配由 TypeScript 驱动 |
| art/Courtyard.blend | 旧版小院，保留以方便对照 | assets/yard.gz，旧版 |
| art/Loess.kra | Krita 分层沙土地面 | assets/sand.png |
| art/Mopan.aseprite | LibreSprite，48 × 48，四行分别朝下、左、右、上，每行六格 | assets/mopan.png（v0.1 备份，v0.2 使用 src/actors.ts 绘制的新动作） |
| assets/title.png | 内置图像工具生成 | 原样嵌入 |

编辑 v0.6 小院后保存 Blender 文件，在 PowerShell 运行以下命令。第二条命令读取已保存的模型，不会重置手动调整。tools/courtyard_v6.py 用于从头生成小院，会替换同名 Blender 文件。旧版 tools/export.ps1 仍供旧小院和绘画源文件使用。

```powershell
$blender = 'D:\steam\steamapps\common\Blender\blender.exe'
& $blender -b art/Courtyard-v6.blend -t 4 --python-exit-code 1 --python-expr "import bpy,os; bpy.ops.export_scene.gltf(filepath=os.path.abspath('assets/yard-v6.glb'),export_format='GLB',export_yup=True)"
node -e "const fs=require('fs');fs.writeFileSync('assets/yard-v6.gz',require('zlib').gzipSync(fs.readFileSync('assets/yard-v6.glb'),{level:9}))"
npm.cmd run build
```

修改三维角色或车模型源码后运行 `node tools/gallery.mjs`，会生成离线鉴赏页，用 Chrome 逐一检查并导出 .work/Figures-v8.glb。再运行 `& $blender -b -t 4 --python-exit-code 1 -P tools/figures.py` 会重新生成 art/Figures-v8.blend。若在 Blender 中继续修改造型合集，请另存文件以保留手工调整。主角和市民仍为八向像素角色。

项目使用 GitHub Desktop 自带 Git。本地 main 分支保留源文件和运行素材，构建结果、依赖、缓存、参考稿和临时截图不入库。Three.js 与马善政字体的许可证保存在 art/ 并随单文件打包。
