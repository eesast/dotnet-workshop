# 科协暑培（.NET 部分）学习型工程

## 介绍

本项目是为 [清华大学电子工程系学生科学技术协会](https://eesast.com) 暑期培训（以下简称「暑培」）的 .NET 部分（或称队式部分）所编写的学习与训练型项目。本项目将带领学生通过制作一款简单的软件来学习 .NET 技术栈，以及其他在未来一年的 [队式程序设计大赛](https://eesast.com/#/contest/list) 开发过程中所用到的技术栈。

由于暑培具有时间短、覆盖面广，且每人负责一部分的特点，而每位主讲人都希望在自己的部分倾囊相授，以达到「速成」的效果，因此以往的倾向于选择知识密集型的教学方式，或多或少造成了「填鸭式」、「量子波动速读」的效果。一项技术（特别是编程领域）的知识点既多又散，即便主讲人们努力抓住主干脉络，也难免落入长篇累牍堆砌知识点的境地，不仅让听者产生厌烦，也不利于同学们掌握这门技术在实际开发当中的应用。

由此，[FranGuam](https://github.com/FranGuam) 创新性地为暑培的网站部分编写了 [web-workshop](https://github.com/eesast/web-workshop) 用于暑培网站部分的学习，极大地提升了学生们的学习积极性。由此，队式的部分拟参考网站部分的成功经验，也开发了一套学习型工程用于队式部分的学习。

**项目主页：**[https://eesast.github.io/dotnet-workshop/](https://eesast.github.io/dotnet-workshop/)  

**参考解答：**[https://github.com/eesast/dotnet-workshop-solution](https://github.com/eesast/dotnet-workshop-solution)（非 `public`，仅讲师内部参考使用）  
**演示效果：**[https://eesast.github.io/dotnet-workshop/demo/](https://eesast.github.io/dotnet-workshop/demo/)

## 学习内容

本工程将实现一个建议的云服务日志分析系统。通过本学习工程，你将学习到以下内容：

1. **C\# 语言与面向对象程序设计。** .NET 是由 [微软公司](https://www.microsoft.com/) 开发的一套开源的软件开发框架与运行时，而 C\# 是适用 .NET 进行软件开发的首选语言。同时，C\# 语言和 .NET SDK 提供了面向对象程序设计的优秀支持。本项目将带领大家了解基本的 .NET 开发环境、熟悉 C\# 的基本语法，并学习一些面向对象程序设计的思想。
2. **多线程并发程序设计。** 进程是操作系统进行分时多任务的抽象以及资源分配的基本单位，而线程是进程当中用于分时多任务的抽象。很多时候，我们的程序需要并发地运行多个任务，而非顺序地运行，这时我们就需要多个线程进行协作。虽然现代应用程序直接使用线程已不多见，线程大都被封装于线程池、异步、并行计算等框架中，但了解线程的原理仍有价值。本项目将带领大家了解何为多线程，以及多线程编程遇到的同步和互斥等问题。
3. **异步与通信。** 在互联网时代，网络应用已屡见不鲜，应用程序之间通过网络进行通信更是常态。而异步则是这种进行网络通信时为进行线程复用以及处理回调地狱等问题所设计的编程模型。本项目将带大家学习由 Google 公司开发的 **远程过程调用（RPC）** 通信框架 [gRPC](https://grpc.io/)，并使用其异步接口来进行网络应用开发。
4. **Avalonia UI。** [Avalonia UI](https://avaloniaui.net/) 是一款开源、跨平台的图形界面（GUI）开发框架，其基于 .NET 框架，是微软官方 GUI 开发框架 [WPF](https://learn.microsoft.com/zh-cn/dotnet/desktop/wpf/overview/) 的跨平台实现。本项目将带您使用 Avalonia UI 设计一个简要的图形界面。
5. **Unity。** Unity 是一款流行的游戏开发引擎，其主要使用 C\# 语言进行开发，也是暑培队式部分的内容。但本项目尚未将 Unity 进行收录，原因在于将 Unity 收录其中稍显困难，尤其是 Unity 项目难以使用 GitHub 进行托管。至于原因为何，参见 [开发札记](./DEVLOG.md) 中关于 Unity 部分的叙述。后续是否可以将 Unity 也加入进来，留待后人的智慧。

## 开始学习

如何开始学习本工程？

本工程的全部文档位于 `docs/` 目录中。首先，同学应当阅读 `docs/00-prepare` 中的文档，进行环境准备与背景了解，以及作业的提交方式。随后，按照数字顺序依次阅读该章节下的指引（`guidance.md`）并完成任务（`tasks.md`）。

+ `00-prepare`
  + [Guidance](./docs/00-prepare/guidance.md)
  + [Tasks](./docs/00-prepare/tasks.md)
+ `01-basic`
  + [Guidance](./docs/01-basic/guidance.md)
  + [Tasks](./docs/01-basic/tasks.md)
+ `02-multithreading`
  + [Guidance](./docs/02-multithreading/guidance.md)
  + [Tasks](./docs/02-multithreading/tasks.md)
+ `03-async-grpc`
  + [Guidance](./docs/03-async-grpc/guidance.md)
  + [Tasks](./docs/03-async-grpc/tasks.md)
+ `04-avalonia`
  + [Guidance](./docs/04-avalonia/guidance.md)
  + [Tasks](./docs/04-avalonia/tasks.md)
+ `05-advanced`
  + [Guidance](./docs/05-advanced/guidance.md)
  + [Tasks](./docs/05-advanced/tasks.md)
+ `appendix`
  + [附录 A：部分名词不同语言对照表](./docs/appendix/appendix-a-glossary.md)

### 关于 Vibe Coding

随着 Coding Agent 的迅速发展，截止今日（2026.7），使用先进的大模型已经能轻松完成本项目的大部分内容。要求同学们手动完成作业既浪费过多时间，又难以进行监管。暑培允许使用 AI 辅助完成作业，但需遵循如下的几条限制：
- 应先在 AI 协助下理解项目整体框架，并挑选你觉得重要部分的代码进行仔细阅读
- 避免用简短的 prompt 向 AI 许愿。你应该编写足够详细的 prompt，明确你想要的功能和实现方式（和模型进行多轮交流来明确需求，完善 prompt，保证你对项目的细节有充分的理解）
- AI 生成的所有代码都应该经过人工 review，这对你理解所学内容至关重要

我们相信同学们参加暑培是为了精进开发能力，而不是为了完成而完成。经过暑培的学习，你将具备一名 **Developer** 应有的**品味（taste）**，指引你在软件开发的广阔世界中不断前行。

> 在 AI 时代，大部分简单的需求都能够通过 AI 在短时间内完成。但现实中的软件系统往往面临着复杂的业务逻辑、多变的需求，以及来自团队协作和长期维护的挑战。
> 一个常见的例子是，AI 快速生成了一个功能模块的代码，但带有许多不必要的条件检查和异常处理逻辑，使得代码变得冗长且难以理解（过度的防御性编程）。如果不对这种情况加以审查和优化，时间长了，整个系统便会成为「屎山」。
> 面对复杂的业务需求，如何简洁、高效地实现功能，如何在长期维护中保持代码的可读性和可扩展性，这都需要开发者具备良好的代码品味（taste）。

## 贡献

若你是本工程代码框架的开发者，你需要认真阅读 [开发者贡献指南](./CONTRIBUTING.md) 来进行开发。

## 反馈

如果你有关于软件本身，或是学习曲线设计等，存在一些疑问或问题，欢迎参考 [Issue #69](https://github.com/eesast/dotnet-workshop/issues/69) 中的指引向我们反馈！

## 后记

本项目受到 [FranGuam](https://github.com/FranGuam) 编写的 [web-workshop](https://github.com/eesast/web-workshop) 启发，并在任务设计上部分参考了 [MIT 6.5840: Spring 2023](http://nil.csail.mit.edu/6.5840/2023/index.html)，以及网站搭建使用了 [jekyll-docs-template](https://github.com/Timothy-Liuxf/jekyll-docs-template)，在此一并表示感谢。

关于开发当中的经历和感悟 ，以及开发幕后的故事和花絮，欢迎阅读 [开发札记](./DEVLOG.md)。

## 开源许可

本项目的全部代码通过 [MIT 许可证](./LICENSE-code.txt)（SPDX-License-Identifier：MIT）进行开源；本项目的全部文档通过 [署名—相同方式共享 4.0 协议国际版](./LICENSE-document.txt)（SPDX-License-Identifier：CC-BY-SA-4.0）进行开源。
