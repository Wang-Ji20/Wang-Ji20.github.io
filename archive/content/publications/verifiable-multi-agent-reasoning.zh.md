---
title: "Towards Verifiable Multi-Agent Reasoning via Constraint-Guided Alignment"
date: 2025-11-20
venue: "NeurIPS 2025 (Oral)"
authors: ["林亦舟", "王教授", "合作学者"]
pdf: "https://example.com/paper.pdf"
code: "https://github.com/example/repo"
tags: ["NeurIPS", "Multi-Agent", "Alignment"]
---

## 摘要 (Abstract)

大型语言模型在复杂多步推理任务中展现出令人瞩目的潜力，但在多智能体协作环境中，随着通信轮次的增加，容易产生累积性幻觉与行为漂移（Behavioral Drift）。

在本文中，我们提出了基于约束引导的对齐框架（Constraint-Guided Alignment, CGA）。通过在智能体交互协议中引入形式化验证谓词与局部拓扑剪枝，有效保证了协作推理链条的可验证性与最终结论的鲁棒性。

## 核心贡献

1. **形式化通信协议**：定义了基于一阶逻辑的形式化通信约束，使得每一个推断步骤都具备自解释与可求证性；
2. **零样本验证器**：无需额外训练判别模型，直接借助确定性规则引擎实现中间结论的快速过滤；
3. **广泛的基准测试**：在 GSM8K-Hard、MATH 及复杂多智能体辩论基准上，推理一致性提升 28.4%。

