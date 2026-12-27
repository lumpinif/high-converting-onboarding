<a href="https://lumpinif.github.io/high-converting-onboarding/?lang=zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/cover-zh-dark.jpg">
    <img src="media/cover-zh-light.jpg" width="100%" alt="High-Converting Onboarding，帮助 AI 设计产品新手引导的 Skill">
  </picture>
</a>

<p align="center">
  <a href="https://lumpinif.github.io/high-converting-onboarding/?lang=zh"><b>亲手试两版</b></a>　 ·　 <a href="https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.3.0/Onboarding-zh.mp4">看 29 秒短片</a>　 ·　 <a href="skills/high-converting-onboarding/references/evidence.md">研究来源</a>　 ·　 <a href="README.md">English</a>
</p>

**一个人走完了你的新手引导，还是不会用，怎么办？** 比如在日语学习应用里，用户能从三个选项里选对答案。真到咖啡店，店员一开口，他还是说不出来。

这个 Skill 是一套给 AI 编程助手用的设计说明。你给它一个产品想法、几张截图或现有代码。它可以帮你决定第一屏放什么、按钮怎么写、用户操作失败后怎么继续，以及怎么验证用户真的会用了。

## 在项目里试一次

先装好 [Node.js](https://nodejs.org/)。在项目文件夹里打开终端，运行下面的命令，按提示选择你用的 AI 助手。

```sh
npx skills add lumpinif/high-converting-onboarding
```

在这个项目里开一个新对话。试试下面的需求，也可以换成自己的产品。

```text
用 $high-converting-onboarding 设计我的日语学习应用的新手引导。
第一次去东京的初学者想在咖啡店点一杯咖啡。
请逐屏展示操作流程，写出按钮文案，说明选错了怎么继续。
```

不用终端也可以。[下载 Skill](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.2.0/high-converting-onboarding.zip) 并解压，把 [SKILL.md](skills/high-converting-onboarding/SKILL.md) 和 references 里的文件一起放进对话，请 AI 按里面的方法做。Skill 本身无需 API 密钥。

## 同一个需求，两套能操作的界面

我们给同一模型开了两个独立对话，发了[同一份产品需求](demo/brief.md)。只有第二个对话读了 Skill。我们把两份方案做成了能操作的界面，用同一套组件、字体和插图，方便你比较。

<a href="https://lumpinif.github.io/high-converting-onboarding/?lang=zh">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="media/kissa-zh.jpg">
    <img src="media/compare-zh.webp" width="100%" alt="左边先选水平和兴趣，右边直接学整句话。答对后左边显示完成，右边收起提示。">
  </picture>
</a>

[打开 Demo](https://lumpinif.github.io/high-converting-onboarding/?lang=zh)，先故意选一次 *Ocha*（茶），再改点咖啡。手机上可以在顶部切换版本，两边各自保留当前进度。展开顶部的需求卡片，可以复制中文改写版提示词。[查看原始英文需求](demo/brief.md)。

| 操作 | [没用 Skill](demo/without.md) | [用了 Skill](demo/with.md) |
|---|---|---|
| 打开应用 | 确认水平和兴趣 | 直接看整句日语，随时修改默认选项 |
| 尝试点单 | 补出缺少的单词 | 选一句完整的回答 |
| 答对以后 | 保存练习目标，结束课程 | 收起提示，自己说一次，再看答案、选择或跳过目标 |

按默认选项完成，两版分别需要 **4 次和 5 次点击**。多的一步让人有机会凭记忆说出来，也可能让一部分人中途离开。Demo 不录音，也不会判断发音。[怎样验证两天后还记不记得？](demo/README.md#how-to-test-it)

## 设计时先问四个问题

这四个问题来自 [Manu Zürcher 对新手引导心理的研究](https://x.com/manu_zurcher/status/2136436724754780363)。

| 用户心里可能在想 | 产品可以怎么做 |
|---|---|
| 这跟我有什么关系？ | 先做用户来的那件事。问一个问题前，先看不同答案会不会改变下一步。 |
| 做起来麻烦吗？ | 给一个能直接试的例子，默认选项允许修改。 |
| 我能自己做到吗？ | 逐步收起提示，让用户看到实际保存或完成的结果。 |
| 我能信任你吗？ | 在决定之前说清楚费用、数据谁能看、拒绝后还能做什么。 |

我们把这套方法扩展到中断恢复、权限拒绝、付费和多人协作。演出票存好以后，重启手机、没有网络还能打开吗？店长发出换班邀请，真的有人接班吗？吉他课结束收起指法图，用户还能弹出和弦吗？

[十类产品案例](skills/high-converting-onboarding/references/patterns.md) · [实验设计与指标](skills/high-converting-onboarding/references/measurement.md)

## 研究能说明什么

[外语词汇实验](https://pubmed.ncbi.nlm.nih.gov/18276894/)发现，反复尝试从记忆里找出答案，有助于之后回忆词汇。这给了我们收起提示的灵感。在新手引导里只加一次练习是否有效，还要单独测试。

[Wikimedia 的实验](https://www.mediawiki.org/wiki/NEWTEA)估计，新用户第一次编辑文章的比例从 21.6% 升到 24.1%。团队还检查了编辑有没有被撤回。判断贡献是否有用，需要多看这一步。长期留存仍需另外验证。

[研究笔记](skills/high-converting-onboarding/references/evidence.md)里还收录了 ASL Bloom、Zumba 和 Duolingo 的案例，以及每个结论能用到哪里。

**我们比较的是 AI 生成的设计，还没有测出真实用户的转化率变化。** 在[另外三份需求的盲评](evals/README.md)中，用了 Skill 的方案自行猜了首次扣款日期。我们修正了指令，要求明确指出缺失的付费条款，再用[新场景复测](evals/README.md#follow-up-after-fixing-the-skill)。

[制作与测试方法](demo/README.md) · [提交反例](https://github.com/lumpinif/high-converting-onboarding/issues) · [MIT 许可](LICENSE)

MIT 许可适用于原创代码和文字。背景画、第三方素材和引用研究保留各自的授权条款。
