---
title: "Spin-Singlet and Spin-Triplet Pairing: Unitary, Nonunitary, and Parity"
date: 2026-12-25 20:30:00
categories:
  - Superconductivity
tags:
  - BdG theory
  - Spin-singlet pairing
  - Spin-triplet pairing
  - Unitary pairing
  - Nonunitary pairing
  - Even-parity pairing
  - Odd-parity pairing
---

<div class="gl-language-switch" aria-label="Article language">
  <span>LANGUAGE / 语言</span>
  <a class="active" href="/2026/12/25/spin-singlet-triplet-unitary-pairing/">English</a>
  <a href="/zh/spin-singlet-triplet-unitary-pairing/">中文</a>
</div>

<div class="page-intro">
  <span class="section-kicker">SUPERCONDUCTIVITY / PAIRING SYMMETRY</span>
  <h1>Spin-singlet, spin-triplet, unitary and nonunitary pairing</h1>
  <p>A BdG-based guide to the spin structure of Cooper pairs, the unitary criterion, and the relation between spin symmetry and even/odd inversion parity.</p>
</div>

> **Central message.** Spin singlet versus spin triplet classifies the exchange symmetry of the spin part of a Cooper pair. Unitary versus nonunitary classifies the matrix structure of the gap in spin space. Even versus odd parity describes how the pair transforms under spatial inversion. These are distinct classifications. They coincide in familiar ways only under additional assumptions, such as a single orbital and even-frequency pairing.

This note follows the BdG-based discussion in [“From the BdG equation to singlet, triplet, unitary and nonunitary superconducting pairing”](https://yxli8023.github.io/2026/10/22/2026-10-22-SC-Unitary/), and develops the parity classification and its limitations in more detail.

## 1. Pairing matrix and the BdG equation

Consider a translationally invariant spinful superconductor. In the Nambu basis

<div class="gl-display-math">
$$

\Psi_{\mathbf k}=
(c_{\mathbf k\uparrow},c_{\mathbf k\downarrow},
c^\dagger_{-\mathbf k\uparrow},c^\dagger_{-\mathbf k\downarrow})^T,

$$
</div>


a common convention for the BdG Hamiltonian is

<div class="gl-display-math">
$$

\mathcal H_{\mathrm{BdG}}(\mathbf k)=
\begin{pmatrix}
h(\mathbf k) & \Delta(\mathbf k)\\
\Delta^\dagger(\mathbf k) & -h^T(-\mathbf k)
\end{pmatrix}.

$$
</div>


The quasiparticle wave function satisfies

<div class="gl-display-math">
$$

\mathcal H_{\mathrm{BdG}}(\mathbf k)
\begin{pmatrix}u(\mathbf k)\\v(\mathbf k)\end{pmatrix}
=E(\mathbf k)
\begin{pmatrix}u(\mathbf k)\\v(\mathbf k)\end{pmatrix}.

$$
</div>


Here $h(\mathbf k)$ is the normal-state Hamiltonian in spin space and $\Delta(\mathbf k)$ is the $2\times2$ spin-pairing matrix. The precise placement of daggers and transposes depends on the chosen Nambu convention; the physical constraints do not.

### 1.1 The fundamental fermionic antisymmetry

The pair amplitude changes sign when the two electrons are exchanged. In the spin-only notation this gives

<div class="gl-display-math">
$$

\boxed{\Delta(\mathbf k)=-\Delta^T(-\mathbf k).}

$$
</div>


More generally, retaining orbital labels and Matsubara frequency,

<div class="gl-display-math">
$$

\Delta_{\alpha a,\beta b}(\mathbf k,i\omega_n)
=-\Delta_{\beta b,\alpha a}(-\mathbf k,-i\omega_n).

$$
</div>


The indices $\alpha,\beta$ label spin and $a,b$ label orbitals or other internal degrees of freedom. This is the Pauli principle for a Cooper pair. It is the safest starting point for classifying pairing: the *complete* pair wave function, not one factor in isolation, must be antisymmetric.

## 2. Spin-singlet and spin-triplet pairing

For a two-component spin-$1/2$ degree of freedom, any $2\times2$ gap matrix can be uniquely decomposed as

<div class="gl-display-math">
$$

\boxed{\Delta(\mathbf k)=
\left[\psi(\mathbf k)\sigma_0+
\mathbf d(\mathbf k)\cdot\boldsymbol\sigma\right]i\sigma_y.}

$$
</div>


The scalar $\psi$ is the singlet component, while the complex vector $\mathbf d=(d_x,d_y,d_z)$ describes the triplet component.

In explicit matrix form,

<div class="gl-display-math">
$$

\Delta=
\begin{pmatrix}
-d_x+i d_y & \psi+d_z\\
-\psi+d_z & d_x+i d_y
\end{pmatrix}.

$$
</div>


### 2.1 Singlet: antisymmetric spin state

The spin-singlet state has total spin $S=0$:

<div class="gl-display-math">
$$

|0,0\rangle=
\frac{1}{\sqrt2}
\left(|\uparrow\downarrow\rangle-
|\downarrow\uparrow\rangle\right).

$$
</div>


Its spin wave function is antisymmetric under exchange. The corresponding gap matrix is

<div class="gl-display-math">
$$

\Delta_s(\mathbf k)=\psi(\mathbf k)i\sigma_y
=\begin{pmatrix}0&\psi\\-\psi&0\end{pmatrix}.

$$
</div>


A pure singlet has no equal-spin components: it pairs opposite spins in the antisymmetric combination.

### 2.2 Triplet: symmetric spin states

The spin-triplet sector has total spin $S=1$ and contains three spin states:

<div class="gl-display-math">
$$

\begin{aligned}
|1,1\rangle&=|\uparrow\uparrow\rangle,\\
|1,0\rangle&=\frac{1}{\sqrt2}
\left(|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle\right),\\
|1,-1\rangle&=|\downarrow\downarrow\rangle.
\end{aligned}

$$
</div>


The spin part is symmetric under exchange. The three components of $\mathbf d$ encode the relative amplitudes and phases of these triplet configurations. For example, a real $d_z$ component gives the $m_S=0$ combination, while suitable combinations of $d_x$ and $d_y$ produce equal-spin pairing.

The singlet/triplet distinction is therefore about the **spin-exchange symmetry**, not about whether the state is unitary or nonunitary.

## 3. Unitary versus nonunitary pairing

This is a second, logically independent classification. It asks whether the pairing matrix acts equally on the two spin directions.

For a spin-space gap matrix, define a unitary state by

<div class="gl-display-math">
$$

\boxed{\Delta(\mathbf k)\Delta^\dagger(\mathbf k)
=D(\mathbf k)\sigma_0,\qquad D(\mathbf k)\geq0.}

$$
</div>


If the product is not proportional to the identity, the state is nonunitary. Where $D>0$, this definition means that $\Delta/\sqrt D$ is a unitary matrix. It does **not** require $\Delta\Delta^\dagger=\sigma_0$ itself.

A useful interpretation comes from the simplest normal state, $h(\mathbf k)=\xi_{\mathbf k}\sigma_0$ with $\xi_{\mathbf k}=\xi_{-\mathbf k}$. Squaring the BdG Hamiltonian gives particle- and hole-sector blocks containing $\xi_{\mathbf k}^2\sigma_0+\Delta\Delta^\dagger$ and $\xi_{\mathbf k}^2\sigma_0+\Delta^\dagger\Delta$. Thus the eigenvalues of $\Delta\Delta^\dagger$ determine the pairing gaps in this simple limit. If the product is proportional to the identity, both spin directions experience the same pairing strength. If not, the two eigenvalues can differ.

### 3.1 Pure singlet is always unitary

For $\Delta_s=\psi i\sigma_y$,

<div class="gl-display-math">
$$

\Delta_s\Delta_s^\dagger
=|\psi|^2\sigma_0.

$$
</div>


A pure spin-singlet state is therefore always unitary.

### 3.2 Pure triplet: the $\mathbf q$-vector criterion

For a pure triplet,

<div class="gl-display-math">
$$

\Delta_t=(\mathbf d\cdot\boldsymbol\sigma)i\sigma_y.

$$
</div>


Using

<div class="gl-display-math">
$$

(\mathbf a\cdot\boldsymbol\sigma)
(\mathbf b\cdot\boldsymbol\sigma)
=(\mathbf a\cdot\mathbf b)\sigma_0
+i(\mathbf a\times\mathbf b)\cdot\boldsymbol\sigma,

$$
</div>


one obtains

<div class="gl-display-math">
$$

\boxed{\Delta_t\Delta_t^\dagger
=|\mathbf d|^2\sigma_0+
i(\mathbf d\times\mathbf d^*)\cdot\boldsymbol\sigma.}

$$
</div>


Introduce

<div class="gl-display-math">
$$

\boxed{\mathbf q(\mathbf k)=
i\,\mathbf d(\mathbf k)\times\mathbf d^*(\mathbf k).}

$$
</div>


The vector $\mathbf q$ is real. The unitary criterion becomes

<div class="gl-display-math">
$$

\begin{aligned}
\text{unitary triplet:}\quad&\mathbf q=0,\\
\text{nonunitary triplet:}\quad&\mathbf q\neq0.
\end{aligned}

$$
</div>


Equivalently, a pure triplet is unitary when $\mathbf d$ and $\mathbf d^*$ are parallel. A complex $\mathbf d$ does not automatically imply nonunitarity: its components may all share a common phase.

In the usual spin-triplet setting, $\mathbf q$ measures the spin-polarized part of the pair amplitude, up to normalization and convention. A nonzero $\mathbf q$ means the pairing distinguishes spin directions and is associated with a time-reversal-odd spin structure.

### 3.3 Examples: unitary does not mean time-reversal invariant

**A real $\mathbf d$ vector.** If $\mathbf d(\mathbf k)$ is real, then $\mathbf q=0$. This is unitary.

**A chiral triplet state.** Let

<div class="gl-display-math">
$$

\mathbf d(\mathbf k)=
\Delta_0(\sin k_x+i\sin k_y)\,\hat{\mathbf z}.

$$
</div>


The scalar factor is complex, but the vector direction is fixed. Consequently $\mathbf d\times\mathbf d^*=0$: the state is unitary. Nevertheless, the chiral phase generally breaks time-reversal symmetry. Thus

<div class="gl-display-math">
$$

\text{unitary}\;\not\Rightarrow\;\text{time-reversal invariant}.

$$
</div>


**A fully spin-polarized triplet example.** Let $f(\mathbf k)$ be a real odd function and choose

<div class="gl-display-math">
$$

\mathbf d(\mathbf k)=
\frac{\Delta_0 f(\mathbf k)}{\sqrt2}(1,i,0),

$$
</div>


with real $\Delta_0$. Then

<div class="gl-display-math">
$$

\Delta_{\uparrow\uparrow}
=-d_x+i d_y=-\sqrt2\Delta_0 f,\qquad
\Delta_{\downarrow\downarrow}
=d_x+i d_y=0.

$$
</div>


Only the $\uparrow\uparrow$ channel is present in this spin basis. Here $\mathbf q\neq0$, so the state is nonunitary. It has a spin-selective pairing structure.

These examples establish three important distinctions:

- Triplet pairing is not necessarily nonunitary.
- Equal-spin pairing is not necessarily nonunitary: both equal-spin channels can participate with the appropriate relative amplitude and phase.
- Time-reversal breaking is not equivalent to nonunitarity: a chiral triplet state can be unitary.

### 3.4 What changes for singlet–triplet mixtures?

For the general gap

<div class="gl-display-math">
$$

\Delta=(\psi\sigma_0+\mathbf d\cdot\boldsymbol\sigma)i\sigma_y,

$$
</div>


direct multiplication gives

<div class="gl-display-math">
$$

\boxed{
\Delta\Delta^\dagger=
(|\psi|^2+|\mathbf d|^2)\sigma_0+
\left[\psi^*\mathbf d+\psi\mathbf d^*
+i\mathbf d\times\mathbf d^*\right]\cdot\boldsymbol\sigma.
}

$$
</div>


The general unitary condition is therefore

<div class="gl-display-math">
$$

\boxed{
\psi^*\mathbf d+\psi\mathbf d^*
+i\mathbf d\times\mathbf d^*=0.
}

$$
</div>


The first two terms describe singlet–triplet interference; the cross product describes the internal complex structure of the triplet vector. One must use this full condition for a mixed state. Checking only $\mathbf d\times\mathbf d^*=0$ is insufficient.

For example, $\psi=\Delta_s$ and $\mathbf d=i\Delta_t\hat{\mathbf z}$ with real $\Delta_s,\Delta_t$ can satisfy the unitary condition even though both singlet and triplet components are nonzero.

## 4. Even and odd parity: a spatial-symmetry classification

Parity is different from spin exchange. In a crystal with inversion symmetry, a Cooper-pair state can be classified by how it transforms under spatial inversion:

<div class="gl-display-math">
$$

\mathbf k\longrightarrow-\mathbf k.

$$
</div>


For a single-orbital basis in which inversion acts trivially on the orbital label, an even-parity gap obeys

<div class="gl-display-math">
$$

\Delta(-\mathbf k)=+\Delta(\mathbf k),

$$
</div>


whereas an odd-parity gap obeys

<div class="gl-display-math">
$$

\Delta(-\mathbf k)=-\Delta(\mathbf k).

$$
</div>


In a centrosymmetric crystal these are often denoted gerade (g, even) and ungerade (u, odd).

Parity is a property under **spatial inversion**, not under exchange of the two spins. In a continuum with rotational symmetry, even and odd orbital angular momenta have even and odd parity, respectively. On a lattice, one should classify the basis functions under the crystal point group rather than assume that every state has a definite continuum angular momentum.

### 4.1 Why even-frequency, single-orbital pairing gives the familiar rule

For a single orbital and even-frequency pairing, the Pauli constraint reduces to

<div class="gl-display-math">
$$

\Delta(\mathbf k)=-\Delta^T(-\mathbf k).

$$
</div>


The singlet spin matrix $i\sigma_y$ is antisymmetric, so its momentum coefficient must be even:

<div class="gl-display-math">
$$

\psi(-\mathbf k)=+\psi(\mathbf k).

$$
</div>


The triplet spin matrices $(\sigma_i i\sigma_y)$ are symmetric, so their momentum coefficients must be odd:

<div class="gl-display-math">
$$

\mathbf d(-\mathbf k)=-\mathbf d(\mathbf k).

$$
</div>


Thus, in this familiar setting,

<div class="gl-display-math">
$$

\boxed{
\begin{array}{c|c|c}
\text{spin structure}&\text{momentum parity}&\text{typical label}\\ \hline
\text{singlet}&\text{even}&\text{even-parity singlet}\\
\text{triplet}&\text{odd}&\text{odd-parity triplet}
\end{array}}

$$
</div>


This is the standard singlet-even / triplet-odd rule. It is a consequence of the Pauli principle **plus** the single-orbital and even-frequency assumptions; it is not an unconditional identity.

### 4.2 Common examples

For a simple one-band model:

- Even-parity singlet: an $s$-wave basis function such as $1$, or a $d$-wave function such as $\cos k_x-\cos k_y$.
- Odd-parity triplet: a $p$-wave basis function such as $\sin k_x$ or $\sin k_y$, or suitable higher odd functions.
- A chiral combination such as $\sin k_x+i\sin k_y$ remains odd under $\mathbf k\to-\mathbf k$, even though it breaks time-reversal symmetry.

The labels $s$, $p$, and $d$ are useful shorthand, but on a lattice the correct symmetry label is the irreducible representation of the point group. Different basis functions can belong to the same representation, and the same informal angular-momentum label may not uniquely determine a lattice representation.

### 4.3 When can the simple singlet-even / triplet-odd rule fail?

The full Pauli constraint includes spin, momentum, orbital, and frequency exchange. If there is more than one orbital, the orbital part can itself be symmetric or antisymmetric. For example, a spin-triplet state can combine with an antisymmetric orbital pair structure and an even momentum function while keeping the total pair amplitude antisymmetric. Conversely, an orbital-antisymmetric singlet can have odd momentum parity.

Odd-frequency pairing provides another possibility. For a single orbital, a spin-triplet state can be even in momentum if it is odd in frequency; a spin-singlet state can be odd in momentum if it is odd in frequency. These possibilities are often discussed using the compact rule

<div class="gl-display-math">
$$

(\text{spin exchange})\times
(\text{orbital exchange})\times
(\text{momentum parity})\times
(\text{frequency parity})=-1.

$$
</div>


Each factor is $+1$ for a symmetric part and $-1$ for an antisymmetric part. Their product must be $-1$.

### 4.4 Inversion in a multiorbital crystal

In a multiorbital system, inversion may act nontrivially on orbital or sublattice indices. Consequently, the parity of the pair is not determined solely by whether a scalar function of momentum is even or odd. One must transform the entire gap matrix using the representation of inversion in the chosen orbital basis.

A practical procedure is:

1. Write the inversion operator acting on the electron basis.
2. Determine how the pair matrix transforms under inversion on both electron indices.
3. Test whether the full gap is an eigenfunction with inversion eigenvalue $+1$ or $-1$.
4. Separately impose the Pauli antisymmetry constraint.

This distinction is especially important in multiorbital and sublattice models, where an apparently even momentum function can belong to an odd-parity pair because of its internal orbital structure.

## 5. Spin–orbit coupling and inversion symmetry

The singlet/triplet decomposition is a useful matrix decomposition in a chosen spin basis. However, when spin–orbit coupling is strong, total spin $S$ is generally not conserved. In that case, “singlet” and “triplet” should be interpreted as the spin structure of the gap matrix, or replaced by the corresponding pseudospin description in a band/Kramers basis.

In a centrosymmetric system, inversion remains a good symmetry even when spin–orbit coupling is present. Pairing states can therefore still be classified by even or odd parity, although their microscopic spin structure may be entangled with orbital and band degrees of freedom.

In a noncentrosymmetric system, parity is not a good quantum number. Singlet and triplet components can mix in the same superconducting state. Antisymmetric spin–orbit coupling often favors a momentum-dependent triplet vector aligned with the spin–orbit field, but the actual allowed mixture and its stability depend on the crystal symmetry and microscopic interactions.

Therefore, when analyzing a realistic model, answer these questions separately:

- Is inversion symmetry present?
- Is spin rotation symmetry present, or is spin strongly entangled with momentum?
- Is the pairing single-orbital or multiorbital?
- Is the pairing even- or odd-frequency?
- Is the state unitary according to its full gap matrix?

## 6. Reading the BdG spectrum: what unitarity changes

The simplest illustration again assumes $h(\mathbf k)=\xi_{\mathbf k}\sigma_0$. The positive BdG energies are determined by the eigenvalues of $\Delta\Delta^\dagger$.

For a pure triplet,

<div class="gl-display-math">
$$

\Delta\Delta^\dagger=
|\mathbf d|^2\sigma_0+\mathbf q\cdot\boldsymbol\sigma.

$$
</div>


Since the two eigenvalues of $\mathbf q\cdot\boldsymbol\sigma$ are $\pm|\mathbf q|$, the positive branches are

<div class="gl-display-math">
$$

\boxed{
E_\pm(\mathbf k)=
\sqrt{\xi_{\mathbf k}^2+|\mathbf d(\mathbf k)|^2
\pm|\mathbf q(\mathbf k)|}.
}

$$
</div>


For a unitary state, $\mathbf q=0$ and the two pairing eigenvalues coincide in this spin-independent normal-state limit. For a nonunitary state, they are generally different, reflecting unequal pairing strengths in the two eigenchannels.

This result should not be overgeneralized. With spin–orbit coupling, magnetic fields, multiple orbitals, or momentum-dependent normal-state spin textures, the normal-state matrix $h(\mathbf k)$ does not commute with the pairing matrix in general. The full BdG Hamiltonian must then be diagonalized; its eigenstates need not carry a definite physical spin.

## 7. A compact comparison

| Classification | What is being classified? | Diagnostic |
|---|---|---|
| Singlet / triplet | Spin-exchange symmetry | Antisymmetric / symmetric spin matrix |
| Unitary / nonunitary | Gap-matrix structure in spin space | $\Delta\Delta^\dagger\propto\sigma_0$ / not proportional |
| Even / odd parity | Inversion transformation of the full pair state | Inversion eigenvalue $+1$ / $-1$ |
| Time-reversal invariant / broken | Transformation under time reversal | Compare the transformed order parameter with the original up to a gauge phase |

For a pure singlet, unitarity is automatic. For a pure triplet, the $\mathbf q$ vector decides unitarity. For a mixed state, use the full singlet–triplet condition. Parity must be checked independently, especially in multiorbital systems.

## 8. A practical workflow for classifying a pairing state

When a candidate gap function is proposed for a microscopic model, the following order of checks avoids common conceptual errors.

1. **Fix the basis and Nambu convention.** State the spin, orbital, sublattice, and band indices.
2. **Impose Fermi antisymmetry.** Verify $\Delta(\mathbf k,i\omega_n)=-\Delta^T(-\mathbf k,-i\omega_n)$ with all internal indices included.
3. **Decompose the spin structure.** For a spin-$1/2$ basis, extract $\psi(\mathbf k)$ and $\mathbf d(\mathbf k)$.
4. **Determine parity using inversion.** Transform the full gap matrix, including orbital indices; do not infer parity from the momentum factor alone.
5. **Test unitarity.** Compute $\Delta\Delta^\dagger$. For a pure triplet, evaluate $\mathbf q=i\mathbf d\times\mathbf d^*$.
6. **Test time reversal separately.** A complex order parameter can break time reversal without being nonunitary.
7. **Diagonalize the full BdG Hamiltonian.** This is essential whenever the normal-state Hamiltonian contains spin–orbit coupling, Zeeman terms, or nontrivial orbital structure.

A useful habit is to report these labels separately. For example, “odd-parity, unitary spin-triplet pairing” conveys more information than simply calling a state “triplet,” and it does not imply time-reversal symmetry breaking.

## 9. Key takeaways

- The BdG pairing matrix is constrained by fermionic antisymmetry: $\Delta(\mathbf k)=-\Delta^T(-\mathbf k)$ in the simple even-frequency spin-only notation.
- Spin singlet and spin triplet refer to antisymmetric and symmetric spin-pair states, respectively.
- Unitary pairing means $\Delta\Delta^\dagger$ is proportional to the identity in spin space. It does not mean the gap matrix itself is the identity.
- A pure singlet is always unitary. A pure triplet is unitary exactly when $\mathbf q=i\mathbf d\times\mathbf d^*=0$.
- Triplet does not mean nonunitary; equal-spin pairing does not by itself mean nonunitary; and time-reversal breaking does not by itself mean nonunitary.
- In the single-orbital, even-frequency case, singlet pairing is even parity and triplet pairing is odd parity. Multiorbital structure and odd-frequency pairing can change this correspondence.
- With strong spin–orbit coupling, spin is not generally a conserved quantum number. Use the full gap matrix and the relevant pseudospin/orbital symmetry representations.

## References

1. M. Sigrist and K. Ueda, “Phenomenological theory of unconventional superconductivity,” *Reviews of Modern Physics* **63**, 239 (1991).
2. A. J. Leggett, “A theoretical description of the new phases of liquid $^3$He,” *Reviews of Modern Physics* **47**, 331 (1975).
3. V. P. Mineev and K. V. Samokhin, *Introduction to Unconventional Superconductivity*, Gordon and Breach (1999).
4. M. Tinkham, *Introduction to Superconductivity*, 2nd ed., McGraw–Hill (1996).
5. Source note: [From the BdG equation to singlet, triplet, unitary and nonunitary superconducting pairing](https://yxli8023.github.io/2026/10/22/2026-10-22-SC-Unitary/).
