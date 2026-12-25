#!/usr/bin/env python3
"""Builds packs/zh/strokes.js: the strokes of every character in packs/zh/characters.js, and its parts.

    python tools/build_zh_strokes.py <hanzi-writer-data folder> <makemeahanzi dictionary.txt>

The first is the npm package hanzi-writer-data (npm pack hanzi-writer-data), the second is
https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt, used only to know which
stroke belongs to which part. Licence of the stroke shapes: packs/zh/ARPHICPL.TXT.

PARTS says how a character is split for tracing. One line each: the character, then its parts in the
dictionary's order. A part is
    女            a component with its meaning in GLOSS
    ~马           the same, and it gives (or hints at) the sound of the whole character
    =top          a piece with no name of its own, called what follows the =
    人@3-4        strokes given by hand (counted from 0) instead of by the dictionary
A character that is not listed is traced whole.
"""
import json, os, re, sys, unicodedata
from datetime import date

PARTS = """
你 亻 尔
他 亻 也
她 女 也
好 女 子
们 亻 ~门
四 囗 儿
百 一 ~白
钱 钅 ~戋
块 土 ~夬
零 雨 ~令
什 亻 十
谁 讠 隹
哪 口 ~那
吗 口 ~马
呢 口 ~尼
多 夕 夕
是 日 疋
没 氵 殳
有 =hand@0-1 月
的 白 勺
很 彳 ~艮
这 辶 文
那 =left_side@0-3 阝@4-5
都 者 阝
和 ~禾 口
在 才 土
些 此 二
去 土 厶
吃 口 乞
喝 口 ~曷
看 手 目
听 口 斤
说 讠 兑
做 亻 故
要 覀 女
想 ~相 心
会 人 云
能 =left_side =right_side
叫 口 丩
认 讠 ~人
识 讠 ~只
喜 壴 口
爸 父 ~巴
妈 女 ~马
哥 可 可
家 宀 豕
朋 月 月
友 =hand@0-1 又
国 囗 玉
美 羊 大
汉 氵 又
字 宀 ~子
名 夕 口
英 艹 ~央
明 日 月
昨 日 乍
号 口 丂
点 ~占 灬
分 八 刀
现 王 ~见
时 日 寸
候 亻 =right_side
星 日 ~生
期 ~其 月
早 日 十
晚 日 ~免
前 =top =bottom
后 =top@0-2 口
饭 饣 ~反
菜 艹 ~采
茶 艹@0-2 人@3-4 木@5-8
果 田 木
杯 木 不
卖 十 ~买
商 =top =bottom
店 广 ~占
服 月 =right_side
学 =top 子
校 木 ~交
医 匚 矢
院 阜 ~完
站 立 ~占
话 讠 舌
视 礻 见
脑 肉 =right_side
影 ~景 彡
椅 木 ~奇
桌 =top 木
热 执 灬
冷 冫 ~令
高 亠 口 =bottom
漂 氵 ~票
谢 讠 ~射
客 宀 ~各
对 又 寸
起 走 ~己
请 讠 ~青
住 亻 ~主
作 亻 乍
老 耂 匕
睡 目 ~垂
觉 =top@0-4 见@5-8
猫 犭 ~苗
狗 犭 句
爱 =top 友
欢 又 欠
怎 乍 心
样 木 ~羊
路 足 各
走 土 =foot
远 辶 ~元
近 辶 ~斤
左 =hand@0-1 工
右 =hand@0-1 口
旁 =top@0-5 ~方@6-9
边 辶 力
机 木 ~几
场 土 =right_side
票 覀 示
船 舟 =right_side
旅 方@0-3 =right_side@4-9
游 氵 ~斿
到 至 ~刂
体 亻 本
病 疒 ~丙
药 艹 ~约
疼 疒 ~冬
眼 目 艮
累 田 糸
红 纟 ~工
黑 =top@0-7 灬
色 =top 巴
新 ~亲 斤
贵 =top 贝
便 亻 更
宜 宀 且
经 纟@0-2 =right_side@3-7
还 辶 不
就 京 尤
次 冫 欠
每 =top@0-1 ~母
过 辶 寸
因 囗 大
所 户 斤
但 亻 ~旦
如 女 口
虽 口 虫
忘 ~亡 心
得 彳 =right_side
知 矢 口
道 辶 首
意 音 心
思 田 心
希 乂 布
望 ~亡@0-2 月@3-6 王@7-10
耶 耳 阝
帝 =top 巾
神 礻 ~申
圣 又 土
教 ~孝 攵
祷 礻 寿
福 礻 ~畐
姐 女 且
写 冖 与
苹 艹 ~平
打 扌 丁
喂 口 ~畏
出 屮 凵
租 禾 且
岁 山 夕
钟 钅 ~中
读 讠 卖
语 讠 吾
您 你 心
帮 ~邦 巾
助 且 力
等 ⺮ 寺
懂 忄 ~董
告 牛 口
诉 讠 斥
慢 忄 ~曼
吧 口 ~巴
找 扌 戈
咖 口 加
啡 口 ~非
奶 女 ~乃
让 讠 上
情 忄 ~青
洗 氵 先
唱 口 ~昌
歌 ~哥 欠
始 女 台
它 宀 匕
准 冫 隹
备 夂 田
别 另 刂
快 忄 夬
给 纟 合
息 自 心
从 人 人
公 八 厶
汽 氵 ~气
宾 宀 兵
馆 饣 ~官
条 夂 木
务 夂 力
员 口 贝
鸡 又 鸟
蛋 疋 虫
穿 穴 牙
试 讠 ~式
表 毛 衣
颜 ~彦 页
答 ⺮ 合
室 宀 至
课 讠 果
男 田 力
笔 ⺮ 毛
姓 女 生
孩 子 ~亥
妹 女 未
篮 ⺮ 监
球 王 ~求
绍 纟 召
踢 足 易
跳 足 兆
舞 ~無 舛
玩 王 元
动 云 力
忙 忄 亡
最 日 取
错 钅 昔
常 尚 巾
然 ~肰 灬
笑 ⺮ 夭
真 直 几
晴 日 ~青
雪 雨 彐
阴 阝 月
完 宀 元
外 夕 卜
第 ⺮ ~弟
泳 氵 ~永
比 ~匕 ~匕
件 亻 牛
跑 足 包
休 亻 木
睛 目 青
纸 纟 氏
安 宀 女
祝 礻 兄
扫 扌 彐
行 彳 亍
信 亻 言
卡 上 卜
银 钅 艮
只 口 八
市 亠 巾
需 雨 而
刚 ~冈 刂
加 力 口
清 氵 ~青
楚 林 疋
护 扌 ~户
照 ~昭 灬
李 木 子
地 土 也
铁 钅 失
换 扌 ~奂
附 阝 ~付
酒 氵 酉
静 青 争
干 一 十
净 冫 争
坏 土 不
空 穴 工
调 讠 周
饱 饣 ~包
筷 ⺮ ~快
汁 氵 十
啤 口 卑
裤 衤 ~库
蓝 艹 监
绿 纟 ~录
结 纟 吉
婚 女 ~昏
爷 父 卩
啊 口 ~阿
难 又 隹
容 宀 谷
易 日 勿
算 ⺮ 具
担 扌 ~旦
糕 米 ~羔
当 ⺌ 彐
饿 饣 我
感 咸 心
渴 氵 曷
张 弓 ~长
刻 亥 刂
冬 夂 ⺀
秋 禾 火
烧 火 尧
冒 日 目
舒 舍 予
物 牛 ~勿
放 ~方 攵
花 艹 ~化
健 亻 ~建
礼 礻 乚
阿 阝 可
典 曲 八
记 讠 ~己
定 宀 疋
城 土 ~成
较 车 ~交
决 冫 夬
辆 车 ~两
碗 石 ~宛
位 亻 立
理 王 ~里
实 宀 头
矮 矢 委
聪 耳 总
努 ~奴 力
像 亻 ~象
跟 足 ~艮
旧 丨 日
澡 氵 ~喿
般 舟 殳
板 木 反
议 讠 ~义
词 讠 司
练 纟 柬
音 立 日
特 牛 寺
戏 又 戈
朵 几 木
脚 肉 却
搬 扌 ~般
梯 木 弟
邻 令 阝
楼 木 ~娄
突 穴 犬
把 扌 ~巴
冰 ~冫 水
箱 ⺮ ~相
灯 火 丁
拿 合 手
盘 舟 皿
被 衤 皮
怕 忄 白
借 亻 昔
成 丁 戈
绩 纟 责
级 纟 ~及
普 並 日
数 娄 攵
提 扌 是
锻 钅 ~段
炼 火 柬
骑 马 ~奇
草 ~艹 早
刮 舌 刂
河 氵 可
环 王 不
境 土 ~竟
季 禾 子
界 田 ~介
树 木 对
阳 阝 日
熊 能 灬
衬 衤 寸
衫 衤 ~彡
帽 巾 ~冒
葡 艹 ~匍
萄 艹 ~匋
裙 衤 君
双 又 又
甜 舌 甘
香 禾 日
蕉 艹 ~焦
鲜 鱼 羊
饮 饣 欠
料 米 斗
元 二 儿
种 禾 ~中
鼻 自 ~畀
短 矢 豆
脸 肉 佥
胖 肉 半
腿 肉 ~退
姨 女 ~夷
相 木 目
顾 厄 页
须 彡 页
该 讠 亥
注 氵 ~主
法 氵 去
且 月 一
除 阝 余
根 木 ~艮
据 扌 ~居
变 亦 又
化 亻 匕
简 ⺮ ~间
奇 大 可
怪 忄 圣
惯 忄 ~贯
响 口 ~向
终 纟 冬
检 木 佥
查 木 旦
接 扌 妾
举 兴 扌
邮 ~由 阝
故 ~古 攵
讲 讠 井
极 木 ~及
优 亻 ~尤
袋 ~代 衣
码 石 ~马
密 ~宓 山
消 氵 ~肖
证 讠 ~正
航 舟 亢
续 纟 卖
签 ⺮ ~佥
取 耳 又
误 讠 ~吴
交 六 乂
停 亻 ~亭
寄 宀 奇
预 ~予 页
辣 辛 束
推 扌 隹
保 亻 呆
饺 饣 ~交
汤 氵 昜
猪 犭 者
海 氵 每
持 扌 寺
联 耳 关
油 氵 ~由
聊 耳 卯
无 一 尢
丢 王 厶
肚 肉 土
警 ~敬 言
饼 饣 ~并
烟 火 因
假 亻 ~叚
活 氵 舌
基 其 土
况 冫 兄
确 石 角
抽 扌 由
禁 林 示
吸 口 及
随 阝 迶
瓶 并 瓦
使 亻 吏
镜 钅 ~竟
帅 刂 巾
默 黑 犬
律 彳 聿
资 次 贝
程 禾 ~呈
咳 口 亥
嗽 口 欶
嘴 口 觜
修 攸 彡
改 己 攵
惜 忄 ~昔
躺 身 尚
破 石 皮
输 车 俞
沙 氵 少
钥 钅 月
软 车 欠
惊 忄 ~京
烦 火 页
孤 子 瓜
悔 忄 每
激 氵 敫
骄 马 乔
傲 亻 ~敖
苦 艹 古
泪 氵 目
松 木 公
讨 讠 寸
羡 羊 次
辛 立 十
奋 大 田
愉 忄 ~俞
笨 ⺮ ~本
格 木 ~各
熟 ~孰 灬
诚 讠 ~成
粗 米 且
泼 氵 发
积 禾 只
懒 忄 赖
貌 豸 ~皃
耐 而 寸
脾 肉 卑
缺 缶 夬
性 忄 生
勇 ~甬 力
秀 禾 乃
管 ⺮ ~官
功 ~工 力
技 扌 支
验 马 佥
竞 立 兄
任 ~亻 ~壬
败 贝 攵
傅 亻 ~尃
收 丩 攵
售 隹 口
货 化 贝
招 扌 ~召
聘 耳 甹
职 耳 ~只
赚 贝 兼
毕 ~比 十
标 木 示
博 十 尃
案 ~安 木
翻 ~番 羽
合 亼 口
杂 九 木
础 石 ~出
授 ~扌 ~受
究 穴 ~九
科 禾 斗
利 禾 刂
留 卯 田
篇 ⺮ 扁
硕 石 页
填 土 真
章 音 十
研 石 开
志 士 心
概 木 既
约 纟 勺
映 日 央
估 亻 ~古
计 讠 十
怀 忄 不
肯 止 肉
恐 巩 心
判 半 刂
量 旦 里
谈 讠 炎
论 讠 ~仑
许 讠 午
支 十 又
按 扌 ~安
括 扌 舌
仅 亻 又
否 不 口
则 贝 刂
划 戈 刂
竟 音 儿
例 亻 列
另 口 力
却 去 卩
甚 甘 匹
此 止 匕
全 入 玉
忽 勿 心
偶 亻 禺
仍 亻 乃
稍 禾 肖
顺 川 页
挺 扌 ~廷
暂 斩 日
渐 氵 斩
观 又 见
导 巳 寸
址 土 ~止
堵 土 者
访 讠 ~方
景 日 ~京
际 阝 示
洋 氵 ~羊
距 足 ~巨
桥 木 ~乔
林 木 木
亚 一 业
洲 氵 ~州
江 氵 工
著 艹 者
倍 亻 咅
折 扌 斤
份 亻 ~分
富 宀 ~畐
购 贝 ~勾
够 句 多
盒 ~合 皿
价 亻 介
浪 氵 良
费 弗 贝
穷 穴 力
省 少 目
剩 乘 刂
塑 朔 土
袜 衤 末
膏 ~高 肉
亿 亻 ~乙
尝 尚 云
顿 屯 页
巧 工 丂
克 十 兄
深 氵 罙
食 人 良
酸 酉 夋
味 口 ~未
柿 木 ~市
针 钅 十
汗 氵 干
减 冫 咸
肥 肉 巴
精 米 青
察 宀 祭
梦 林 夕
肤 肉 ~夫
醒 酉 ~星
危 ~厃 㔾
险 阝 佥
血 丿 皿
暗 日 音
擦 扌 察
窗 穴 囱
户 丶 尸
掉 扌 卓
挂 扌 圭
光 ⺌ 兀
宽 宀 苋
垃 土 立
圾 土 ~及
桶 木 甬
乱 舌 乚
弄 玉 廾
墙 土 啬
敲 高 攴
扔 扌 乃
拾 扌 合
台 厶 口
硬 石 更
脏 肉 庄
窄 穴 乍
整 敕 ~正
燥 火 ~喿
猴 犭 ~侯
棵 木 果
凉 冫 京
暖 日 爰
群 君 羊
狮 犭 ~师
湿 氵 显
润 氵 ~闰
温 氵 ~昷
污 氵 亏
叶 口 十
植 木 ~直
传 亻 专
代 亻 弋
广 丶 厂
播 扌 番
降 阝 ~夅
低 亻 ~氐
剧 ~居 刂
济 氵 齐
扩 扌 广
村 木 ~寸
社 礻 土
纪 纟 ~己
艺 艹 ~乙
增 土 曾
组 纟 且
织 纟 ~只
抱 扌 ~包
歉 兼 ~欠
扰 扌 尤
童 立 里
父 八 乂
鼓 壴 支
掌 尚 手
漫 氵 ~曼
俩 亻 两
龄 齿 ~令
陪 阝 咅
孙 子 小
握 扌 屋
谊 讠 ~宜
谅 讠 京
咱 口 自
贺 加 贝
尊 酋 寸
暑 日 者
集 隹 木
彩 ~采 彡
引 弓 丨
效 交 攵
演 氵 寅
排 扌 非
扬 扌 ~昜
符 ⺮ ~付
励 ~厉 ~力
键 钅 ~建
规 夫 见
拒 扌 ~巨
绝 纟 色
批 扌 比
评 讠 ~平
供 亻 ~共
限 阝 艮
允 厶 儿
值 亻 ~直
部 咅 阝
范 艹 ~氾
列 歹 刂
何 亻 可
详 讠 羊
细 纟 田
切 七 刀
仔 亻 ~子
态 ~太 心
猜 犭 青
吵 口 少
扮 扌 分
弹 弓 单
忆 忄 ~乙
拉 扌 立
骗 马 扁
抬 扌 ~台
脱 肉 兑
呀 口 ~牙
指 扌 ~旨
撞 扌 童
材 木 ~才
各 夂 口
怜 忄 令
悉 釆 心
"""

GLOSS = dict(x.split('=') for x in """亻=person|尔=you (old word)|也=also|女=woman|子=child|门=door|囗=enclosure|儿=child; legs
一=one|白=white|钅=metal|戋=small|土=earth|夬=to divide|雨=rain|令=order, command|十=ten|讠=speech|隹=bird|口=mouth
那=that|马=horse|尼=nun|夕=evening|日=sun|疋=foot|氵=water|殳=old weapon|月=moon|勺=spoon|彳=step|艮=stubborn
辶=to walk|文=writing|阝=town|者=(one who)|禾=grain|才=only just|此=this|二=two|厶=private|乞=to beg|曷=why (old word)
手=hand|目=eye|斤=axe|兑=to exchange|故=reason|覀=west; cover|相=each other|心=heart|人=person|云=cloud|丩=to entwine
只=only|壴=drum|父=father|巴=to cling to|可=can|宀=roof|豕=pig|又=hand; again|玉=jade|羊=sheep|大=big
艹=grass, plants|央=centre|乍=suddenly|丂=breath|占=to occupy|灬=fire|八=eight; to divide|刀=knife|王=king; jade
见=to see|寸=inch|生=to be born|其=its|免=to avoid|饣=food|反=opposite|采=to pick|木=tree, wood|田=field|不=not
买=to buy|广=wide; building|交=to exchange, to hand over|匚=box|矢=arrow|阜=hill|完=to finish|立=to stand|舌=tongue
礻=spirit; altar|肉=flesh, body|景=scenery|彡=streaks|奇=strange|执=to hold|冫=ice|亠=lid|票=ticket|射=to shoot
各=each|走=to walk|己=oneself|青=blue-green|主=master|耂=old|匕=spoon|垂=to hang down|犭=animal|苗=seedling
句=sentence|友=friend|欠=to lack; to yawn|足=foot|元=first; yuan|工=work|方=square; direction|力=strength
几=small table|示=to show; altar|舟=boat|斿=to swim, to drift|至=to arrive|刂=knife|本=root|疒=sickness|丙=third
约=to arrange|冬=winter|糸=silk|纟=silk|亲=relative|贝=shell; money|更=to change|且=moreover|京=capital city
尤=especially|母=mother|户=door|旦=dawn|虫=insect|亡=to lose|首=head|音=sound|乂=to cut|布=cloth|耳=ear|巾=cloth
申=to state|孝=respect for parents|攵=to tap; action|寿=long life|畐=full
冖=cover|与=to give; and|平=flat|扌=hand|丁=nail; person|畏=to fear|屮=sprout|凵=open box|山=mountain|中=middle|卖=to sell|吾=I (old word)|你=you|邦=country|⺮=bamboo|寺=temple|忄=heart|董=to direct|牛=cow, ox|斥=to scold|曼=long, graceful|戈=spear|加=to add|非=not|乃=so, then (old word)|上=up|先=first|昌=bright; thriving|哥=older brother|台=platform|夂=to go slowly|另=another|合=to join|自=self; nose|气=air, steam|兵=soldier|官=official|鸟=bird|穴=cave, hole|牙=tooth|式=style, pattern|毛=hair, fur|衣=clothes|彦=elegant|页=head; page|果=fruit|亥=pig (zodiac)|未=not yet|监=to watch over|求=to ask for|召=to summon|易=easy; to change|兆=omen|無=without|舛=feet apart|取=to take|昔=long ago|尚=still; to esteem|肰=dog meat|夭=bending; young|直=straight|彐=hand; snout|卜=to divine|弟=younger brother|永=forever|包=to wrap|氏=clan|兄=older brother|亍=step|言=words|而=and, but|冈=ridge|林=woods|昭=bright|失=to lose|奂=bright, many|付=to pay|酉=wine jar|争=to compete|周=around; week|快=fast|卑=low|衤=clothes|库=storehouse|录=to record|吉=lucky|昏=dusk|卩=kneeling person|阿=(before names)|谷=valley|勿=do not|具=tool|米=rice|羔=lamb|⺌=small|我=I, me|咸=all; salty|弓=bow|长=long|⺀=ice|火=fire|尧=lofty|舍=house|予=to give|化=to change|建=to build|乚=hidden|曲=bent; song|成=to become|车=vehicle|两=two|石=stone|宛=winding|里=village; inside|头=head|委=to entrust|总=always; all|奴=slave|象=elephant; image|丨=line|喿=birds chirping|义=right, justice|司=to manage|柬=to choose|却=but; to step back|般=kind, sort|娄=(an old name)|犬=dog|水=water|皿=dish|皮=skin|责=duty|及=to reach|並=side by side|是=to be|段=section|早=early|竟=finally|介=between|对=right; facing|能=can; bear (old meaning)|用=to use|冒=to cover; to risk|匍=to crawl|匋=pottery|君=ruler|甘=sweet|焦=burnt|鱼=fish|斗=to fight; a measure|畀=to give|豆=bean|佥=all|半=half|退=to step back|夷=(an old people)|厄=hardship|去=to go|余=extra; I (old word)|居=to live|亦=also|间=between; room|圣=holy|贯=to pierce|向=towards|妾=concubine|兴=to rise|由=from|古=old|井=well
代=era; to replace|宓=quiet|肖=to resemble|正=straight|亢=high|吴=Wu (old state; surname)|六=six|亭=pavilion|辛=bitter|束=bundle|呆=dull|昜=sunny|每=every|关=to close|卯=(an old calendar sign)|尢=lame|敬=to respect|并=and; together|因=because|叚=to borrow|角=horn; corner|迶=to walk|瓦=tile|吏=official|黑=black|聿=brush|次=next; time|呈=to show|欶=to suck|觜=beak|攸=far|身=body|俞=to agree|少=few|瓜=melon|敫=to shine|乔=tall|敖=to wander|公=public|孰=who|发=to send|赖=to rely on|豸=animal with a long back|皃=looks|缶=jar|甬=path|支=to support|壬=(an old calendar sign)|尃=to spread|甹=to send|兼=both|比=to compare|安=peaceful|番=turn; foreign|羽=feather|亼=to gather|九=nine|出=to go out|受=to receive|扁=flat|真=real|开=to open|士=scholar|既=already|止=to stop|巩=firm|炎=hot; flame|仑=order|午=noon|列=row|匹=a match; (for horses)|入=to enter|禺=(an old word)|川=river|廷=court|斩=to cut|巳=snake (zodiac)|巨=huge|业=work|州=state|咅=to spit out|分=to divide|勾=hook|多=many|良=good|弗=not|乘=to ride|朔=new moon|末=end|高=tall|乙=second; hook|屯=to gather|罙=deep|夋=to walk slowly|市=city|干=dry|祭=to worship|夫=man|星=star|厃=to look up|㔾=kneeling person|丿=a slash|察=to examine|囱=chimney|丶=a dot|尸=body|卓=tall; outstanding|圭=jade tablet|兀=high and bare|苋=amaranth|廾=two hands|啬=stingy|攴=to tap|庄=village|敕=order|侯=lord|爰=then|师=teacher|显=clear|闰=extra (leap)|昷=warm|亏=to lose|专=special|弋=to shoot|厂=cliff; factory|夅=to come down|氐=base|齐=even|曾=once, before|齿=tooth|小=small|屋=house|宜=suitable|酋=chief|寅=(an old calendar sign)|厉=severe|色=colour|共=together|氾=to flood|歹=bad|七=seven|太=too; very|单=single|旨=aim|童=child|釆=to pick out""".replace('\n', '|').split('|'))

# Written differently inside a character from how it stands alone: how the part is shown.
SHOWN = {'阜': '阝', '肉': '月'}
READ = {'刂': 'dāo', '只': 'zhǐ', '艮': 'gèn', '斿': 'yóu', '夬': 'guài'}  # where the dictionary is unclear or silent
IDS = '⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻'
plain = lambda py: ''.join(c for c in unicodedata.normalize('NFD', py) if not unicodedata.combining(c) or c == '\u0308')


def children(decomp):
    """The top-level pieces of an ideographic description: ⿰女子 -> [女, 子]."""
    pos = 0
    def node():
        nonlocal pos
        c = decomp[pos]; pos += 1
        return [node() for _ in range(3 if c in '⿲⿳' else 2)] if c in IDS else c
    t = node()
    return t if isinstance(t, list) else [t]


def main(data, dictionary):
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'packs', 'zh')
    src = open(os.path.join(root, 'characters.js'), encoding='utf-8').read()
    chars = dict(re.findall(r'^`?([\u4e00-\u9fff])\|([^|]*)\|', src, re.M)[::-1])
    chars = {c: chars[c] for c in dict.fromkeys(re.findall(r'^`?([\u4e00-\u9fff])\|', src, re.M))}
    entries = {}
    for line in open(dictionary, encoding='utf-8'):
        o = json.loads(line); entries[o['character']] = o
    parts = {l.split()[0]: l.split()[1:] for l in PARTS.strip().splitlines()}
    bad = [f'{c} is not in the course' for c in parts if c not in chars]
    out = []
    for c, rom in chars.items():
        d = json.load(open(os.path.join(data, c + '.json'), encoding='utf-8'))
        n = len(d['strokes'])
        e = entries[c]
        kids = children(e['decomposition'])
        row = {'strokes': d['strokes'], 'medians': d['medians']}
        ps = []
        for i, spec in enumerate(parts.get(c, [])):
            spec, _, at = spec.partition('@')
            if at:
                a, b = map(int, at.split('-')); own = list(range(a, b + 1))
            else:
                own = [k for k, m in enumerate(e['matches']) if m and m[0] == i]
                kid = kids[i] if i < len(kids) else None
                want = {'阜': '阝', '肉': '⺼', '匚': '匸'}.get(spec.lstrip('~'), spec.lstrip('~'))
                if not spec.startswith('=') and kid != want: bad.append(f'{c}: part {i} is {kid}, not {spec}')
            p = {'strokes': own}
            if spec.startswith('='):
                p['en'] = spec[1:].replace('_', ' ')
            else:
                ch = spec.lstrip('~')
                p['th'] = SHOWN.get(ch, ch)
                if ch not in GLOSS: bad.append(f'{c}: no meaning for {ch}'); continue
                p['en'] = GLOSS[ch]
                if spec.startswith('~'):
                    p['rom'] = READ.get(ch) or entries[ch]['pinyin'][0]
                    p['sound'] = 'same' if plain(p['rom']) == plain(rom) else 'near'
            ps.append(p)
        if ps:
            if sorted(k for p in ps for k in p['strokes']) != list(range(n)): bad.append(f'{c}: parts do not cover its {n} strokes once each')
            row['parts'] = sorted(ps, key=lambda p: p['strokes'][0])
        if len(d['medians']) != n: bad.append(f'{c}: strokes and medians differ')
        out.append(f' {json.dumps(c, ensure_ascii=False)}: {json.dumps(row, ensure_ascii=False, separators=(",", ":"))}')
    if bad: sys.exit('\n'.join(bad))
    with open(os.path.join(root, 'strokes.js'), 'w', encoding='utf-8') as f:
        f.write('// Generated by tools/build_zh_strokes.py: the strokes of each character and its parts, for app/trace.js.\n'
                '// Stroke shapes: Copyright (C) 1999 Arphic Technology Co., Ltd., under the Arphic Public License (ARPHICPL.TXT in\n'
                '// this folder), through Make Me a Hanzi (github.com/skishore/makemeahanzi) and hanzi-writer-data 2.0.1.\n'
                f'// Changed on {date.today()}: only this course\'s characters kept, in one file, their strokes grouped into parts.\n'
                'window.STROKES = {\n' + ',\n'.join(out) + '\n};\n')
    print(f'{len(out)} characters, {len(parts)} with parts')


if __name__ == '__main__':
    main(*sys.argv[1:3])
