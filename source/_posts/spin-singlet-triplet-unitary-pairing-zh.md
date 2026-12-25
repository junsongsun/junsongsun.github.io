---
title: "从 BdG 方程理解单重态、三重态、幺正与非幺正配对：偶宇称和奇宇称"
date: 2026-12-25 20:31:00
permalink: /zh/spin-singlet-triplet-unitary-pairing/
categories:
  - Superconductivity
tags:
  - BdG 理论
  - 自旋单重态
  - 自旋三重态
  - 幺正配对
  - 非幺正配对
  - 偶宇称配对
  - 奇宇称配对
---

<div class="gl-language-switch" aria-label="文章语言">
  <span>语言 / LANGUAGE</span>
  <a href="/2026/12/25/spin-singlet-triplet-unitary-pairing/">English</a>
  <a class="active" href="/zh/spin-singlet-triplet-unitary-pairing/">中文</a>
</div>

<div class="page-intro">
  <span class="section-kicker">SUPERCONDUCTIVITY / PAIRING SYMMETRY</span>
  <h1>单重态、三重态、幺正与非幺正配对</h1>
  <p>从 BdG 方程出发理解 Cooper 对的自旋结构、幺正性判据，以及自旋对称性与偶宇称/奇宇称之间的关系。</p>
</div>

> **核心思想。** 单重态与三重态描述 Cooper 对自旋部分在交换两个电子时的对称性；幺正与非幺正描述超导配对矩阵在自旋空间中的结构；偶宇称与奇宇称描述完整配对态在空间反演下的变换性质。这是三组不同的分类。只有在单轨道、偶频配对等额外条件下，前两者中的自旋分类才与偶/奇宇称呈现常见的一一对应关系。

本笔记以 [“从 BdG 方程理解单重态、三重态与幺正、非幺正超导配对”](https://yxli8023.github.io/2026/10/22/2026-10-22-SC-Unitary/) 为基础，保留其 BdG 推导和物理图像，并进一步系统讨论偶宇称、奇宇称以及多轨道、自旋轨道耦合条件下的推广。

## 1. 配对矩阵与 BdG 方程

考虑具有平移对称性的自旋 $1/2$ 电子超导体系。取 Nambu 基底

<div class="gl-display-math">
$$

&#92;Psi_{&#92;mathbf k}=
(c_{&#92;mathbf k&#92;uparrow},c_{&#92;mathbf k&#92;downarrow},
c^&#92;dagger_{-&#92;mathbf k&#92;uparrow},c^&#92;dagger_{-&#92;mathbf k&#92;downarrow})^T,

$$
</div>


一种常用的 BdG 哈密顿量写法为

<div class="gl-display-math">
$$

&#92;mathcal H_{&#92;mathrm{BdG}}(&#92;mathbf k)=
&#92;begin{pmatrix}
h(&#92;mathbf k) & &#92;Delta(&#92;mathbf k)&#92;&#92;
&#92;Delta^&#92;dagger(&#92;mathbf k) & -h^T(-&#92;mathbf k)
&#92;end{pmatrix}.

$$
</div>


对应的准粒子本征方程为

<div class="gl-display-math">
$$

&#92;mathcal H_{&#92;mathrm{BdG}}(&#92;mathbf k)
&#92;begin{pmatrix}u(&#92;mathbf k)&#92;&#92;v(&#92;mathbf k)&#92;end{pmatrix}
=E(&#92;mathbf k)
&#92;begin{pmatrix}u(&#92;mathbf k)&#92;&#92;v(&#92;mathbf k)&#92;end{pmatrix}.

$$
</div>


其中 $h(\mathbf k)$ 是正常态自旋空间哈密顿量，$\Delta(\mathbf k)$ 是 $2\times2$ 的自旋配对矩阵。不同 Nambu 基底约定可能改变非对角块中转置和共轭转置的具体位置，但不改变下面的物理约束。

### 1.1 费米子反对易关系：分类的出发点

Cooper 对由两个费米子组成，交换两个电子的全部量子数后，配对振幅必须变号。因此，在仅显式保留自旋指标的记号中，

<div class="gl-display-math">
$$

&#92;boxed{&#92;Delta(&#92;mathbf k)=-&#92;Delta^T(-&#92;mathbf k).}

$$
</div>


如果进一步保留轨道指标和 Matsubara 频率，则一般关系为

<div class="gl-display-math">
$$

&#92;Delta_{&#92;alpha a,&#92;beta b}(&#92;mathbf k,i&#92;omega_n)
=-&#92;Delta_{&#92;beta b,&#92;alpha a}(-&#92;mathbf k,-i&#92;omega_n).

$$
</div>


这里 $\alpha,\beta$ 是自旋指标，$a,b$ 是轨道或其他内部自由度指标。这是 Cooper 配对必须满足的 Pauli 反对称性。最稳妥的分类方法是从完整配对波函数出发，而不是只看自旋、动量或轨道中的某一个部分。

## 2. 自旋单重态与三重态配对

对于两个自旋 $1/2$ 的电子，自旋总角动量可以为 $S=0$ 或 $S=1$。任意 $2\times2$ 自旋配对矩阵都可以唯一分解为

<div class="gl-display-math">
$$

&#92;boxed{&#92;Delta(&#92;mathbf k)=
&#92;left[&#92;psi(&#92;mathbf k)&#92;sigma_0+
&#92;mathbf d(&#92;mathbf k)&#92;cdot&#92;boldsymbol&#92;sigma&#92;right]i&#92;sigma_y.}

$$
</div>


其中 $\psi$ 是单重态分量，$\mathbf d=(d_x,d_y,d_z)$ 是三重态的复矢量序参量。

将其展开成矩阵形式：

<div class="gl-display-math">
$$

&#92;Delta=
&#92;begin{pmatrix}
-d_x+i d_y & &#92;psi+d_z&#92;&#92;
-&#92;psi+d_z & d_x+i d_y
&#92;end{pmatrix}.

$$
</div>


### 2.1 单重态配对：自旋反对称态

单重态的总自旋为 $S=0$，其自旋波函数为

<div class="gl-display-math">
$$

|0,0&#92;rangle=
&#92;frac{1}{&#92;sqrt2}
&#92;left(|&#92;uparrow&#92;downarrow&#92;rangle-
|&#92;downarrow&#92;uparrow&#92;rangle&#92;right).

$$
</div>


交换两个电子的自旋指标时，单重态波函数变号，因此它是自旋反对称态。对应的配对矩阵为

<div class="gl-display-math">
$$

&#92;Delta_s(&#92;mathbf k)=&#92;psi(&#92;mathbf k)i&#92;sigma_y
=&#92;begin{pmatrix}0&&#92;psi&#92;&#92;-&#92;psi&0&#92;end{pmatrix}.

$$
</div>


纯单重态不包含 $\uparrow\uparrow$ 或 $\downarrow\downarrow$ 等自旋配对分量，而是由两个相反自旋组成反对称组合。

### 2.2 三重态配对：自旋对称态

三重态的总自旋为 $S=1$，具有三个自旋态：

<div class="gl-display-math">
$$

&#92;begin{aligned}
|1,1&#92;rangle&=|&#92;uparrow&#92;uparrow&#92;rangle,&#92;&#92;
|1,0&#92;rangle&=&#92;frac{1}{&#92;sqrt2}
&#92;left(|&#92;uparrow&#92;downarrow&#92;rangle+|&#92;downarrow&#92;uparrow&#92;rangle&#92;right),&#92;&#92;
|1,-1&#92;rangle&=|&#92;downarrow&#92;downarrow&#92;rangle.
&#92;end{aligned}

$$
</div>


三重态的自旋波函数在交换两个电子的自旋指标时保持不变。$\mathbf d$ 矢量的三个分量编码三个三重态通道的相对幅度和相位。例如，实数 $d_z$ 对应 $m_S=0$ 的三重态组合，而 $d_x,d_y$ 的特定组合可以给出等自旋配对。

因此，单重态/三重态分类讨论的是**自旋交换对称性**，与配对是否幺正是两个不同的问题。

## 3. 幺正配对与非幺正配对

幺正与非幺正是另一种分类。它关心的是：配对矩阵对不同自旋方向的作用是否相同？

对于自旋空间的配对矩阵，如果满足

<div class="gl-display-math">
$$

&#92;boxed{&#92;Delta(&#92;mathbf k)&#92;Delta^&#92;dagger(&#92;mathbf k)
=D(&#92;mathbf k)&#92;sigma_0,&#92;qquad D(&#92;mathbf k)&#92;geq0,}

$$
</div>


则称为幺正配对（unitary pairing）。如果该乘积不正比于单位矩阵，则称为非幺正配对（nonunitary pairing）。在 $D>0$ 的位置，这一条件等价于 $\Delta/\sqrt D$ 是幺正矩阵。注意，幺正性并不要求 $\Delta\Delta^\dagger$ 本身等于单位矩阵，只要求它正比于单位矩阵。

这一判据可以从最简单的正常态 $h(\mathbf k)=\xi_{\mathbf k}\sigma_0$（且 $\xi_{\mathbf k}=\xi_{-\mathbf k}$）理解。将 BdG 哈密顿量平方后，粒子和空穴部分分别出现 $\xi_{\mathbf k}^2\sigma_0+\Delta\Delta^\dagger$ 和 $\xi_{\mathbf k}^2\sigma_0+\Delta^\dagger\Delta$。因此，在这一简单极限下，$\Delta\Delta^\dagger$ 的本征值决定配对能隙。如果它正比于单位矩阵，两个自旋通道感受到相同的配对强度；如果不正比于单位矩阵，不同本征通道的配对强度就可能不同。

### 3.1 纯单重态一定是幺正配对

对于纯单重态

<div class="gl-display-math">
$$

&#92;Delta_s=&#92;psi i&#92;sigma_y,

$$
</div>


直接计算得到

<div class="gl-display-math">
$$

&#92;Delta_s&#92;Delta_s^&#92;dagger
=|&#92;psi|^2&#92;sigma_0.

$$
</div>


因此，纯自旋单重态配对必然是幺正配对。这一性质来自单重态配对矩阵的结构，而不是额外施加的条件。

### 3.2 纯三重态：$\mathbf q$ 矢量判据

对于纯三重态，

<div class="gl-display-math">
$$

&#92;Delta_t=(&#92;mathbf d&#92;cdot&#92;boldsymbol&#92;sigma)i&#92;sigma_y.

$$
</div>


利用 Pauli 矩阵恒等式

<div class="gl-display-math">
$$

(&#92;mathbf a&#92;cdot&#92;boldsymbol&#92;sigma)
(&#92;mathbf b&#92;cdot&#92;boldsymbol&#92;sigma)
=(&#92;mathbf a&#92;cdot&#92;mathbf b)&#92;sigma_0
+i(&#92;mathbf a&#92;times&#92;mathbf b)&#92;cdot&#92;boldsymbol&#92;sigma,

$$
</div>


可以得到

<div class="gl-display-math">
$$

&#92;boxed{&#92;Delta_t&#92;Delta_t^&#92;dagger
=|&#92;mathbf d|^2&#92;sigma_0+
i(&#92;mathbf d&#92;times&#92;mathbf d^*)&#92;cdot&#92;boldsymbol&#92;sigma.}

$$
</div>


定义

<div class="gl-display-math">
$$

&#92;boxed{&#92;mathbf q(&#92;mathbf k)=
i&#92;,&#92;mathbf d(&#92;mathbf k)&#92;times&#92;mathbf d^*(&#92;mathbf k).}

$$
</div>


由于 $\mathbf d\times\mathbf d^*$ 是纯虚矢量，$\mathbf q$ 是实矢量。因此，纯三重态的幺正性判据为

<div class="gl-display-math">
$$

&#92;begin{aligned}
&#92;text{幺正三重态：}&#92;quad&&#92;mathbf q=0,&#92;&#92;
&#92;text{非幺正三重态：}&#92;quad&&#92;mathbf q&#92;neq0.
&#92;end{aligned}

$$
</div>


换句话说，幺正三重态要求 $\mathbf d$ 与 $\mathbf d^*$ 平行。$\mathbf d$ 是复矢量并不意味着配对一定非幺正；如果各分量只有一个共同的复相位，仍然可以满足 $\mathbf q=0$。

在通常的自旋三重态语境下，$\mathbf q$ 描述配对振幅中具有自旋极化的部分（具体归一化和符号取决于约定）。当 $\mathbf q\neq0$ 时，配对对不同自旋方向具有选择性，并具有时间反演奇的自旋结构。

### 3.3 典型例子：幺正性不等价于时间反演不变性

**例一：实的 $\mathbf d$ 矢量。** 若 $\mathbf d(\mathbf k)$ 为实矢量，则 $\mathbf q=0$，所以配对是幺正的。

**例二：手性三重态配对。** 考虑

<div class="gl-display-math">
$$

&#92;mathbf d(&#92;mathbf k)=
&#92;Delta_0(&#92;sin k_x+i&#92;sin k_y)&#92;,&#92;hat{&#92;mathbf z}.

$$
</div>


尽管标量因子是复数，但 $\mathbf d$ 的方向始终沿着 $\hat{\mathbf z}$，所以 $\mathbf d\times\mathbf d^*=0$。该配对态是幺正的。然而，手性组合通常破坏时间反演对称性。因此

<div class="gl-display-math">
$$

&#92;text{幺正}&#92;;&#92;not&#92;Rightarrow&#92;;&#92;text{时间反演不变}.

$$
</div>


**例三：真正的非幺正三重态。** 令 $f(\mathbf k)$ 为实的奇函数，并取

<div class="gl-display-math">
$$

&#92;mathbf d(&#92;mathbf k)=
&#92;frac{&#92;Delta_0 f(&#92;mathbf k)}{&#92;sqrt2}(1,i,0),

$$
</div>


其中 $\Delta_0$ 为实数。此时

<div class="gl-display-math">
$$

&#92;Delta_{&#92;uparrow&#92;uparrow}
=-d_x+i d_y=-&#92;sqrt2&#92;Delta_0 f,&#92;qquad
&#92;Delta_{&#92;downarrow&#92;downarrow}
=d_x+i d_y=0.

$$
</div>


也就是说，在这个自旋基底中只有 $\uparrow\uparrow$ 配对通道存在，而没有 $\downarrow\downarrow$ 通道。此时 $\mathbf q\neq0$，配对是非幺正的，具有明显的自旋选择性。

由此需要区分以下三个概念：

- 三重态不等于非幺正。三重态既可以是幺正，也可以是非幺正。
- 等自旋配对不必然是非幺正。如果 $\uparrow\uparrow$ 和 $\downarrow\downarrow$ 两个通道以合适的幅度和相位同时存在，仍然可以形成幺正三重态。
- 时间反演对称性破缺不等于非幺正。手性三重态可以破坏时间反演对称性，同时保持 $\mathbf q=0$。

### 3.4 单重态与三重态混合时的幺正条件

对于一般的混合配对矩阵

<div class="gl-display-math">
$$

&#92;Delta=(&#92;psi&#92;sigma_0+&#92;mathbf d&#92;cdot&#92;boldsymbol&#92;sigma)i&#92;sigma_y,

$$
</div>


计算得到

<div class="gl-display-math">
$$

&#92;boxed{
&#92;Delta&#92;Delta^&#92;dagger=
(|&#92;psi|^2+|&#92;mathbf d|^2)&#92;sigma_0+
&#92;left[&#92;psi^*&#92;mathbf d+&#92;psi&#92;mathbf d^*
+i&#92;mathbf d&#92;times&#92;mathbf d^*&#92;right]&#92;cdot&#92;boldsymbol&#92;sigma.
}

$$
</div>


因此，混合态的完整幺正条件为

<div class="gl-display-math">
$$

&#92;boxed{
&#92;psi^*&#92;mathbf d+&#92;psi&#92;mathbf d^*
+i&#92;mathbf d&#92;times&#92;mathbf d^*=0.
}

$$
</div>


其中前两项描述单重态与三重态之间的干涉，最后一项描述三重态矢量内部的复相位结构。混合态必须使用这个完整条件，不能只检查 $\mathbf d\times\mathbf d^*=0$。

例如，取 $\psi=\Delta_s$、$\mathbf d=i\Delta_t\hat{\mathbf z}$，其中 $\Delta_s,\Delta_t$ 都是实数，则该混合态可以满足幺正条件。因此，单重态与三重态同时存在，并不自动意味着非幺正。

## 4. 偶宇称与奇宇称：空间反演对称性分类

宇称（parity）与自旋交换对称性不同。在具有空间反演对称性的晶体中，可以考察配对态在空间反演操作下如何变化。动量空间中的反演对应

<div class="gl-display-math">
$$

&#92;mathbf k&#92;longrightarrow-&#92;mathbf k.

$$
</div>


对于反演在轨道基底上作用平凡的单轨道模型，偶宇称配对满足

<div class="gl-display-math">
$$

&#92;Delta(-&#92;mathbf k)=+&#92;Delta(&#92;mathbf k),

$$
</div>


奇宇称配对满足

<div class="gl-display-math">
$$

&#92;Delta(-&#92;mathbf k)=-&#92;Delta(&#92;mathbf k).

$$
</div>


在具有反演对称性的晶体中，偶宇称和奇宇称也常分别记作 gerade（g）和 ungerade（u）。

需要强调：宇称描述的是**空间反演变换性质**，而单重态/三重态描述的是**自旋交换对称性**。在连续旋转对称体系中，偶数和奇数轨道角动量分别具有偶宇称和奇宇称；但在晶格体系中，更严格的分类是晶体点群的不可约表示，而不应总是直接使用连续空间中的角动量标签。

### 4.1 为什么常见情况下单重态对应偶宇称、三重态对应奇宇称？

先考虑最常见的情形：单轨道、偶频配对。此时 Pauli 反对称性约束为

<div class="gl-display-math">
$$

&#92;Delta(&#92;mathbf k)=-&#92;Delta^T(-&#92;mathbf k).

$$
</div>


单重态矩阵 $i\sigma_y$ 是反对称矩阵，因此其动量系数必须满足

<div class="gl-display-math">
$$

&#92;psi(-&#92;mathbf k)=+&#92;psi(&#92;mathbf k).

$$
</div>


也就是说，单重态配对函数是偶函数，对应偶宇称。

三重态矩阵 $\sigma_i i\sigma_y$ 是对称矩阵，因此其动量系数必须满足

<div class="gl-display-math">
$$

&#92;mathbf d(-&#92;mathbf k)=-&#92;mathbf d(&#92;mathbf k).

$$
</div>


也就是说，三重态配对函数是奇函数，对应奇宇称。

因此，在单轨道、偶频这一常见条件下，

<div class="gl-display-math">
$$

&#92;boxed{
&#92;begin{array}{c|c|c}
&#92;text{自旋结构}&&#92;text{动量宇称}&&#92;text{通常的称呼}&#92;&#92; &#92;hline
&#92;text{单重态}&&#92;text{偶}&&#92;text{偶宇称单重态}&#92;&#92;
&#92;text{三重态}&&#92;text{奇}&&#92;text{奇宇称三重态}
&#92;end{array}}

$$
</div>


这就是常见的“单重态—偶宇称、三重态—奇宇称”对应关系。但它来自 Pauli 原理与单轨道、偶频等假设的共同作用，并不是无条件成立的恒等关系。

### 4.2 常见的偶宇称和奇宇称配对函数

对于简单的单能带模型，常见例子包括：

- 偶宇称单重态：$s$ 波函数，例如 $1$；$d$ 波函数，例如 $\cos k_x-\cos k_y$。
- 奇宇称三重态：$p$ 波函数，例如 $\sin k_x$、$\sin k_y$；以及其他奇函数构成的更高阶配对。
- 手性组合 $\sin k_x+i\sin k_y$ 在 $\mathbf k\to-\mathbf k$ 下仍然变号，因此仍然是奇宇称；复数相位只说明它可能破坏时间反演对称性，并不改变它的宇称。

$s$、$p$、$d$ 等名称是有用的直观简称，但在晶格中，严格的分类应根据晶体点群的不可约表示来完成。同一个不可约表示可能有多个基函数，而相同的角动量简称也不一定唯一决定晶格表示。

### 4.3 什么时候单重态—偶宇称、三重态—奇宇称的规则不再成立？

Pauli 反对称性约束涉及自旋、动量、轨道和频率的全部交换性质。如果体系有多个轨道，轨道部分本身也可以是对称或反对称的。例如，三重态自旋结构可以与反对称的轨道配对结构结合，同时具有偶动量函数，整体仍满足费米子反对称性。反过来，轨道反对称的单重态也可以具有奇动量宇称。

奇频配对则提供了另一种可能性。对于单轨道体系，若三重态配对在频率交换下是奇函数，其动量部分可以是偶函数；若单重态配对为奇频，其动量部分则可以是奇函数。因此，可以将总的 Pauli 约束概括为

<div class="gl-display-math">
$$

(&#92;text{自旋交换})&#92;times
(&#92;text{轨道交换})&#92;times
(&#92;text{动量宇称})&#92;times
(&#92;text{频率宇称})=-1.

$$
</div>


每一个因子在相应自由度对交换为对称时取 $+1$，反对称时取 $-1$。所有部分的乘积必须为 $-1$。

### 4.4 多轨道晶体中的反演操作

在多轨道模型中，空间反演可能非平凡地作用在轨道、亚晶格等内部自由度上。因此，不能只通过动量函数是否满足 $f(-\mathbf k)=\pm f(\mathbf k)$ 就判断完整配对态的宇称。配对矩阵还包含轨道结构，必须将反演算符作用到配对矩阵的两个电子指标上，再判断完整配对态是否具有确定的反演本征值。

实际操作时建议按以下步骤进行：

1. 写出所选电子基底上的反演算符。
2. 明确反演对两个电子的自旋、轨道和亚晶格指标分别如何作用。
3. 对完整配对矩阵实施反演变换，判断其本征值是 $+1$ 还是 $-1$。
4. 独立地检查 Pauli 反对称性。

这一点在多轨道和亚晶格模型中尤其重要：即使动量部分是偶函数，内部轨道结构也可能使完整配对态具有奇宇称。

## 5. 自旋轨道耦合与反演对称性

单重态/三重态分解是在给定自旋基底下对配对矩阵进行的有用数学分解。但当自旋轨道耦合很强时，总自旋 $S$ 通常不再是守恒量。因此，此时“单重态”和“三重态”更准确地说是配对矩阵的自旋结构；在能带或 Kramers 简并子空间中，也常需要使用赝自旋（pseudospin）语言。

如果体系具有空间反演对称性，即使存在自旋轨道耦合，偶宇称和奇宇称仍然是良好的分类标签。不过，配对态的微观自旋结构可能与轨道和能带自由度纠缠在一起。

如果体系缺少反演对称性，则偶宇称和奇宇称不再是严格的量子数。单重态与三重态分量可以出现在同一个超导态中。反对称自旋轨道耦合通常会使三重态矢量与动量相关的自旋轨道场产生特定关联，但具体允许的混合形式和稳定性仍由晶体对称性与微观相互作用决定。

因此，分析真实模型时，建议分别回答以下问题：

- 正常态是否具有空间反演对称性？
- 自旋旋转对称性是否存在，还是自旋已与动量强烈纠缠？
- 配对是单轨道还是多轨道？
- 配对在频率交换下是偶频还是奇频？
- 根据完整配对矩阵，配对态是幺正还是非幺正？

## 6. 从 BdG 能谱理解幺正性

再考虑最简单的正常态 $h(\mathbf k)=\xi_{\mathbf k}\sigma_0$。在这一情况下，正能 BdG 谱由 $\Delta\Delta^\dagger$ 的本征值决定。

对于纯三重态，

<div class="gl-display-math">
$$

&#92;Delta&#92;Delta^&#92;dagger=
|&#92;mathbf d|^2&#92;sigma_0+&#92;mathbf q&#92;cdot&#92;boldsymbol&#92;sigma.

$$
</div>


由于 $\mathbf q\cdot\boldsymbol\sigma$ 的两个本征值是 $\pm|\mathbf q|$，正能分支为

<div class="gl-display-math">
$$

&#92;boxed{
E_&#92;pm(&#92;mathbf k)=
&#92;sqrt{&#92;xi_{&#92;mathbf k}^2+|&#92;mathbf d(&#92;mathbf k)|^2
&#92;pm|&#92;mathbf q(&#92;mathbf k)|}.
}

$$
</div>


当配对是幺正的，$\mathbf q=0$，在这个自旋无关的正常态极限下两个配对本征通道具有相同的能隙。当配对是非幺正的，两个分支通常不同，反映出配对对不同自旋本征通道的作用强度不等。

需要注意，这个简单公式不能直接推广到所有模型。如果正常态包含自旋轨道耦合、磁场、多轨道结构或非平凡的动量依赖自旋纹理，$h(\mathbf k)$ 一般不能与配对矩阵同时对角化。这时必须对完整 BdG 哈密顿量进行数值或解析对角化，准粒子本征态也未必具有确定的物理自旋。

## 7. 几种分类的对比

| 分类 | 研究对象 | 判据 |
|---|---|---|
| 单重态 / 三重态 | 自旋交换对称性 | 自旋矩阵反对称 / 对称 |
| 幺正 / 非幺正 | 自旋空间配对矩阵 | $\Delta\Delta^\dagger\propto\sigma_0$ / 不正比于单位矩阵 |
| 偶宇称 / 奇宇称 | 完整配对态的空间反演性质 | 反演本征值 $+1$ / $-1$ |
| 时间反演不变 / 破缺 | 时间反演变换性质 | 变换后能否通过规范相位与原序参量等价 |

纯单重态必然幺正；纯三重态是否幺正由 $\mathbf q$ 决定；单重态和三重态混合时需要使用完整幺正条件。宇称则必须单独检查，尤其是在多轨道体系中。

## 8. 对实际科研计算的分类流程

当你从微观模型提出一个候选配对函数时，可以按照以下顺序检查，避免混淆不同的分类概念。

1. **明确基底和 Nambu 约定。** 说明自旋、轨道、亚晶格和能带指标。
2. **检查费米子反对称性。** 对包含全部内部指标的配对矩阵验证 $\Delta(\mathbf k,i\omega_n)=-\Delta^T(-\mathbf k,-i\omega_n)$。
3. **分解自旋结构。** 在自旋 $1/2$ 基底中提取 $\psi(\mathbf k)$ 与 $\mathbf d(\mathbf k)$。
4. **通过反演操作判断宇称。** 对包含轨道结构的完整配对矩阵做反演变换，不要只根据动量因子判断。
5. **检验幺正性。** 计算 $\Delta\Delta^\dagger$；纯三重态时计算 $\mathbf q=i\mathbf d\times\mathbf d^*$。
6. **独立检验时间反演。** 复数序参量可能破坏时间反演，但不一定非幺正。
7. **对角化完整 BdG 哈密顿量。** 尤其当正常态存在自旋轨道耦合、Zeeman 项或复杂轨道结构时，这一步不可省略。

在论文中最好分别报告这些标签。例如，“奇宇称、幺正三重态配对”比仅仅称为“三重态配对”包含更多信息，而且它本身并不意味着时间反演对称性一定破缺。

## 9. 核心结论

- BdG 配对矩阵受到费米子反对称性约束：在简单的偶频、自旋空间记号中，$\Delta(\mathbf k)=-\Delta^T(-\mathbf k)$。
- 单重态与三重态描述自旋波函数在交换两个电子时的反对称和对称性质。
- 幺正配对要求 $\Delta\Delta^\dagger$ 正比于自旋空间单位矩阵，并不要求配对矩阵本身就是单位矩阵。
- 纯单重态一定幺正；纯三重态是否幺正由 $\mathbf q=i\mathbf d\times\mathbf d^*$ 是否为零决定。
- 三重态不等于非幺正；等自旋配对不等于非幺正；时间反演破缺也不等于非幺正。
- 在单轨道、偶频配对中，单重态通常对应偶宇称，三重态通常对应奇宇称。多轨道结构和奇频配对可能改变这种简单对应。
- 当自旋轨道耦合很强时，自旋通常不是守恒量，应结合完整配对矩阵以及赝自旋、轨道和能带对称性进行分类。

## 参考文献

1. M. Sigrist and K. Ueda, “Phenomenological theory of unconventional superconductivity,” *Reviews of Modern Physics* **63**, 239 (1991).
2. A. J. Leggett, “A theoretical description of the new phases of liquid $^3$He,” *Reviews of Modern Physics* **47**, 331 (1975).
3. V. P. Mineev and K. V. Samokhin, *Introduction to Unconventional Superconductivity*, Gordon and Breach (1999).
4. M. Tinkham, *Introduction to Superconductivity*, 2nd ed., McGraw–Hill (1996).
5. 原始学习笔记：[从 BdG 方程理解单重态、三重态与幺正、非幺正超导配对](https://yxli8023.github.io/2026/10/22/2026-10-22-SC-Unitary/)。
