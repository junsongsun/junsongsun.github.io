---
title: "Ginzburg–Landau Theory: From Fundamentals to Practical Research"
date: 2026-12-25 12:30:00
categories:
  - Superconductivity
tags:
  - Ginzburg–Landau theory
  - Landau phase transitions
  - Superconductivity
  - Multi-component order parameters
  - Microscopic derivation
  - Research methods
  - Pair susceptibility
---

<div class="page-intro">
  <span class="section-kicker">SUPERCONDUCTIVITY / THEORY & PRACTICE</span>
  <h1>Ginzburg–Landau theory</h1>
  <p>A practical guide from symmetry principles and variational equations to microscopic coefficients, competing instabilities, multicomponent superconductivity, and research workflows.</p>
</div>

> **What this note is for.** The goal is not merely to memorize the standard superconducting GL free energy. It is to learn how to construct the correct functional for a new model, determine its coefficients, identify the stable phase, and extract experimentally or numerically testable consequences. The same logic applies to magnetism, charge order, density waves, excitonic order, nematicity, and other symmetry-breaking transitions.

## 1. The central idea: an effective theory of an ordered phase

Ginzburg–Landau (GL) theory is a coarse-grained description of a phase transition in terms of an order parameter. An order parameter distinguishes phases by symmetry: it vanishes in the symmetric phase and becomes nonzero when the symmetry is broken.

For a conventional superconducting transition, the order parameter is a complex field \(\psi(\mathbf r)\). Its phase is associated with the broken global \(U(1)\) symmetry, while its magnitude measures the local strength of the condensate. In a microscopic BCS description, \(\psi\) is proportional to the pairing amplitude or gap parameter near the transition; the proportionality depends on the normalization convention.

The basic GL assumption is that sufficiently close to a continuous transition:

1. the order parameter is small;
2. it varies slowly on microscopic length scales;
3. the free energy can be expanded in powers of the order parameter and its gradients;
4. every term must respect the symmetries of the normal state, including gauge invariance when electromagnetism is present.

The resulting theory is an **effective free-energy functional**, not a microscopic Hamiltonian. Its coefficients encode microscopic information that must be obtained from a microscopic model, experiment, or numerical calculation.

### 1.1 Landau expansion for a scalar order parameter

For a spatially uniform real order parameter \(\phi\), the simplest expansion is

\[
f(\phi)=f_0+a(T)\phi^2+\frac{b}{2}\phi^4+\frac{c}{3}\phi^6+\cdots.
\]

For a continuous transition, take \(a(T)=a_0(T-T_c)\), with \(a_0>0\), and \(b>0\). The equilibrium state minimizes \(f\):

\[
\frac{\partial f}{\partial\phi}
=2a\phi+2b\phi^3=0.
\]

Thus

\[
\phi=0,\qquad
\phi^2=-\frac{a}{b}\quad(a<0).
\]

The order parameter grows continuously below \(T_c\), with mean-field scaling \(\phi\propto (T_c-T)^{1/2}\). The sixth-order term is not needed when \(b>0\), but it becomes essential when the quartic coefficient vanishes or turns negative. In the latter case, a stable expansion requires a positive higher-order term and the transition can become first order.

**Practical lesson:** do not automatically truncate every GL theory at fourth order. First determine whether the quartic form is positive in every direction in order-parameter space.

### 1.2 Symmetry determines the allowed powers

If the normal state is invariant under \(\phi\to-\phi\), odd powers are forbidden. For a complex superconducting order parameter, gauge invariance under

\[
\psi(\mathbf r)\rightarrow e^{i\chi}\psi(\mathbf r)
\]

for a constant phase \(\chi\) forbids terms such as \(\psi\), \(\psi^2\), or \(\psi^3\) in a single-component free energy. The lowest local invariants are \(|\psi|^2\), \(|\psi|^4\), and so on.

This is the first rule for constructing a GL theory:

> **Write down the symmetry transformations before writing down the free energy.** The allowed invariants follow from the transformation properties of the order parameter.

## 2. Single-component superconducting GL theory

### 2.1 Gauge-invariant free-energy functional

For a charged superconducting condensate, a standard SI-unit convention is

\[
\begin{aligned}
F[\psi,\mathbf A]=F_n+\int d^dr\bigg[
&\alpha(T)|\psi|^2+\frac{\beta}{2}|\psi|^4\\
&+K\left|\left(\boldsymbol\nabla-\frac{iq_*}{\hbar}\mathbf A\right)\psi\right|^2
+\frac{|\mathbf B|^2}{2\mu_0}
\bigg],
\end{aligned}
\]

where

- \(\psi(\mathbf r)\) is the complex superconducting order parameter;
- \(\alpha(T)\simeq\alpha_0(T-T_c)\), with \(\alpha_0>0\);
- \(\beta>0\) stabilizes the ordered state;
- \(K>0\) is the gradient stiffness;
- \(q_*\) is the signed charge of the condensate (for a Cooper pair, its magnitude is \(2e\));
- \(\mathbf A\) is the vector potential and \(\mathbf B=\boldsymbol\nabla\times\mathbf A\);
- \(\mu_0\) is the vacuum permeability.

The covariant derivative is

\[
\mathbf D=\boldsymbol\nabla-\frac{iq_*}{\hbar}\mathbf A.
\]

Under a local gauge transformation,

\[
\psi\to e^{iq_*\Lambda/\hbar}\psi,\qquad
\mathbf A\to\mathbf A+\boldsymbol\nabla\Lambda,
\]

the combination \(\mathbf D\psi\) transforms in the same way as \(\psi\), so the gradient energy is gauge invariant.

Different books absorb factors of \(\hbar\), \(2m\), or the order-parameter normalization into \(K\), \(\alpha\), and \(\beta\). The physical results are unchanged, but coefficients should never be compared before checking conventions and units.

### 2.2 Uniform equilibrium and condensation energy

Set \(\mathbf A=0\) and assume \(\psi\) is uniform. Then

\[
f_s-f_n=\alpha|\psi|^2+\frac{\beta}{2}|\psi|^4.
\]

Minimizing with respect to \(\psi^*\),

\[
\frac{\partial f}{\partial\psi^*}
=\alpha\psi+\beta|\psi|^2\psi=0.
\]

The equilibrium solution is

\[
|\psi_0|^2=
\begin{cases}
0,&\alpha>0,\\
-\alpha/\beta,&\alpha<0.
\end{cases}
\]

The free-energy difference below \(T_c\) is

\[
f_s-f_n=-\frac{\alpha^2}{2\beta}.
\]

This gives a useful consistency check for numerical work: if a fitted quartic GL model predicts a lower-energy superconducting state, its minimum should reproduce the directly calculated condensation energy within the range where the expansion is valid.

### 2.3 Deriving the GL equation by variation

For a spatially varying order parameter, the equilibrium field is obtained from the functional derivative

\[
\frac{\delta F}{\delta\psi^*(\mathbf r)}=0.
\]

For the convention above, this gives

\[
\boxed{
\alpha\psi+\beta|\psi|^2\psi-K\mathbf D^2\psi=0.
}
\]

This is the first GL equation. The variation is with respect to \(\psi^*\), treating \(\psi\) and \(\psi^*\) as independent variables during the calculus of variations.

A useful derivation identity is

\[
\delta\int d^dr\,K(D_i\psi)^*(D_i\psi)
\quad\Longrightarrow\quad
-KD_iD_i\psi,
\]

after integration by parts and omission of the boundary term under appropriate boundary conditions.

The second GL equation follows by varying the vector potential. With the convention used here, the superconducting current is

\[
\boxed{
\mathbf j_s=
\frac{2Kq_*}{\hbar}\,
\operatorname{Im}\!\left[\psi^*\mathbf D\psi\right].
}
\]

Combining this current with Maxwell's equation gives the electromagnetic response of the condensate. Always keep the sign of \(q_*\) consistent with the definition of \(\mathbf D\).

### 2.4 Coherence length, penetration depth, and type-I/type-II behavior

Linearize the GL equation around the normal state and set \(\mathbf A=0\). The scale over which the order parameter recovers from a perturbation is the coherence length,

\[
\xi=\sqrt{\frac{K}{|\alpha|}}.
\]

For a uniform condensate, the current response is proportional to \(-\mathbf A\), giving the London penetration depth. With the present normalization,

\[
\lambda^{-2}=
\frac{2\mu_0Kq_*^2}{\hbar^2}|\psi_0|^2.
\]

The dimensionless GL parameter is

\[
\kappa=\frac{\lambda}{\xi}.
\]

In the conventional isotropic single-component theory, the boundary between type-I and type-II behavior is \(\kappa=1/\sqrt{2}\). The two length scales have different physical meanings: \(\xi\) controls recovery of the condensate amplitude, whereas \(\lambda\) controls magnetic-field screening.

**Research use:** extracting \(\xi\), \(\lambda\), and \(\kappa\) from a microscopic calculation or numerical fit lets one connect a pairing model to vortex structure, critical fields, and magnetic response.

### 2.5 Boundary conditions

The bulk GL equation is not a complete boundary-value problem until boundary conditions are specified. If the surface does not break pairs and there is no surface contribution, a common natural boundary condition is

\[
\mathbf n\cdot\mathbf D\psi=0,
\]

where \(\mathbf n\) is the surface normal. Pair-breaking surfaces, interfaces, and proximity-coupled systems require more general boundary terms and boundary conditions. Do not impose a bulk boundary condition blindly in a finite geometry.

## 3. From one component to multicomponent order parameters

Many important superconductors cannot be described by one complex scalar. Several components may be required because the pairing transforms as a multidimensional irreducible representation of the crystal point group, because distinct pairing channels are nearly degenerate, or because multiple bands or internal degrees of freedom participate.

Write

\[
\boldsymbol\eta=(\eta_1,\eta_2,\ldots,\eta_N)^T.
\]

The components may represent basis functions of a pairing representation, distinct pairing channels, or a set of low-energy collective fields. These interpretations are not interchangeable: their transformation laws must be stated explicitly.

### 3.1 General structure of a multicomponent GL functional

A general local expansion has the form

\[
F=\int d^dr\left[
f_2(\boldsymbol\eta)+f_4(\boldsymbol\eta)
+f_{\mathrm{grad}}(\boldsymbol\eta)+\cdots
\right].
\]

The quadratic term is

\[
f_2=\boldsymbol\eta^\dagger A(T)\boldsymbol\eta,
\]

where \(A\) is a Hermitian matrix constrained by symmetry. The quartic term is a sum of all independent fourth-order invariants allowed by the symmetry. The gradient sector takes the general form

\[
f_{\mathrm{grad}}=
K^{ij}_{ab}(D_i\eta_a)^*(D_j\eta_b),
\]

with summation over component indices \(a,b\) and spatial indices \(i,j\). Crystal symmetry relates or forbids many entries of \(K^{ij}_{ab}\).

The practical construction procedure is:

1. specify how every component transforms under the point group, time reversal, inversion, and gauge \(U(1)\);
2. construct all independent quadratic invariants;
3. construct all independent quartic invariants;
4. construct all symmetry-allowed gradient invariants;
5. include couplings to external fields and other order parameters when permitted.

For an unconventional superconductor, group theory is the systematic way to do this. Guessing only from \(|\eta_1|^2+|\eta_2|^2\) can omit terms that determine the actual phase.

### 3.2 Worked example: a two-component order parameter

Consider a two-component complex order parameter \((\eta_x,\eta_y)\) with a symmetry that permits

\[
f=\alpha S+\beta_1S^2+\beta_2|\eta_x^2+\eta_y^2|^2,
\qquad S=|\eta_x|^2+|\eta_y|^2.
\]

For fixed \(S\), the last invariant satisfies

\[
0\leq|\eta_x^2+\eta_y^2|^2\leq S^2.
\]

- If \(\beta_2>0\), the energy is minimized by \(\eta_y=\pm i\eta_x\), for which \(\eta_x^2+\eta_y^2=0\). This is a chiral combination and generally breaks time-reversal symmetry.
- If \(\beta_2<0\), the energy favors the largest possible value, achieved when the two components have a common phase up to a sign. This is a real, nematic-like combination in the appropriate representation.

The sign and magnitude of the quartic coefficients therefore select the state *inside* a degenerate order-parameter space. The linearized instability alone cannot distinguish these states because the quadratic term is identical for all directions when the transition is degenerate.

For this quartic form to be bounded from below, one needs \(\beta_1>0\) when \(\beta_2\geq0\), and \(\beta_1+\beta_2>0\) when \(\beta_2<0\). The example is schematic: the exact basis functions and invariant set depend on the crystal point group and the representation being considered.

### 3.3 Relative phases and collective modes

For two components, write

\[
\eta_1=|\eta_1|e^{i\theta_1},\qquad
\eta_2=|\eta_2|e^{i\theta_2}.
\]

The overall phase is coupled to the electromagnetic gauge field, while the relative phase \(\theta_1-\theta_2\) is gauge invariant. Quartic or quadratic mixing terms can lock the relative phase. Fluctuations of the relative phase and of the relative amplitudes generate collective modes beyond the single-component amplitude and phase fluctuations.

This distinction is useful in multiband superconductivity: a multiband system does not automatically imply several independent order parameters. If interband coupling locks all gaps into one soft combination, the critical mode near \(T_c\) may still be effectively single-component. Multiple soft eigenmodes require a genuinely multicomponent low-energy theory.

## 4. Competing orders and coexistence

GL theory is not restricted to superconductivity. Suppose a system supports superconducting order \(\psi\) and a second order parameter \(\phi\), such as nematic, magnetic, charge-density-wave, or excitonic order. A simple coupled functional is

\[
f=\alpha_\psi|\psi|^2+\frac{\beta_\psi}{2}|\psi|^4
+\alpha_\phi\phi^2+\frac{\beta_\phi}{2}\phi^4
+\gamma|\psi|^2\phi^2.
\]

Here \(\gamma\) controls the interaction between the two orders:

- \(\gamma>0\): the orders compete; developing one raises the cost of the other.
- \(\gamma<0\): the orders attract and can promote coexistence, subject to stability.
- \(\gamma=0\): they decouple at this order, though higher-order or fluctuation effects may still couple them.

For the quartic potential to be bounded from below, one needs \(\beta_\psi>0\), \(\beta_\phi>0\), and, when \(\gamma<0\), \(\gamma>-\sqrt{\beta_\psi\beta_\phi}\) in the convention written above.

To determine the phase diagram, minimize with respect to the two amplitudes. Defining \(x=|\psi|^2\) and \(y=\phi^2\), the stationary equations are

\[
\begin{pmatrix}
\beta_\psi & \gamma\\
\gamma & \beta_\phi
\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix}
=-
\begin{pmatrix}\alpha_\psi\\\alpha_\phi\end{pmatrix}.
\]

The determinant

\[
\Delta=\beta_\psi\beta_\phi-\gamma^2
\]

helps classify the coexistence solution. A stationary solution is physically relevant only if \(x\geq0\), \(y\geq0\), the quartic form is stable, and the Hessian confirms a minimum. One must also compare its free energy with the pure-\(\psi\), pure-\(\phi\), and normal states.

**Do not infer coexistence merely because the coupled stationary equations have a solution.** It may be a saddle point or a metastable state. Compare all candidate free energies.

This framework is useful for studying whether superconductivity competes or coexists with nematicity, magnetism, density waves, or excitonic order, and for understanding why one transition may suppress or enhance another.

## 5. Multiple pairing channels and finite-momentum order

### 5.1 Nearly degenerate pairing channels

Suppose two pairing channels have complex amplitudes \(\eta_s\) and \(\eta_d\). A symmetry-allowed expansion may contain

\[
\begin{aligned}
f={}&\alpha_s|\eta_s|^2+\alpha_d|\eta_d|^2
+\frac{\beta_s}{2}|\eta_s|^4+\frac{\beta_d}{2}|\eta_d|^4\\
&+\beta_{sd}|\eta_s|^2|\eta_d|^2
+\tilde\beta\left(\eta_s^{*2}\eta_d^2+\mathrm{c.c.}\right)+\cdots.
\end{aligned}
\]

The last term depends on the relative phase. Depending on its sign and the other coefficients, the state may favor a real combination such as \(s+d\), or a complex combination such as \(s+id\). A complex relative phase can break time-reversal symmetry even though each pure channel preserves it.

The correct question is not simply “which channel has the largest pairing susceptibility?” It is:

1. which mode first becomes unstable?
2. how close is the next mode?
3. what are the quartic couplings between the modes?
4. does the second component condense at a lower temperature?
5. does the resulting state break additional symmetries?

If the channels are well separated in quadratic mass, a one-component theory may be sufficient near the first transition. If they are nearly degenerate, discarding the subleading channel can miss a second transition or a mixed state.

### 5.2 Multiple wave vectors

For pair-density-wave or finite-momentum pairing, the order parameter can be expanded as

\[
\Delta(\mathbf r)=\sum_a\eta_a(\mathbf r)e^{i\mathbf Q_a\cdot\mathbf r}.
\]

The amplitudes \(\eta_a\) vary slowly, while \(\mathbf Q_a\) labels the candidate ordering wave vectors. Translation symmetry imposes momentum-selection rules on the GL invariants. For example, a term is allowed only when the total wave vector carried by its fields sums to a reciprocal lattice vector.

The quadratic kernel often has the form

\[
F_2=\sum_{\mathbf q}\Delta_{\mathbf q}^*
\,\mathcal L^{-1}(\mathbf q)\,\Delta_{\mathbf q}.
\]

The first instability occurs at the momentum where the lowest eigenvalue of \(\mathcal L^{-1}(\mathbf q)\) reaches zero. If several symmetry-related wave vectors become soft together, the quartic terms decide whether the stable phase is single-\(Q\), double-\(Q\), or a more complex multi-\(Q\) state.

This is the appropriate route for treating several distinct momentum-space order parameters. Do not force all such components into one uniform scalar \(\Delta\).

## 6. Microscopic derivation: where do the GL coefficients come from?

Phenomenological GL theory determines the structure of the free energy, but not its coefficients. In microscopic superconductivity, the GL expansion can be obtained from BCS theory or an effective fermionic action near \(T_c\). Gor'kov's derivation established the connection between BCS theory and GL theory in the appropriate near-transition regime.

### 6.1 Start from interaction channels

Suppose an attractive interaction is decomposed into candidate pairing channels,

\[
H_{\mathrm{int}}=-\sum_{ab}V_{ab}P_a^\dagger P_b,
\]

where \(P_a\) is a Cooper-pair operator with a specified form factor, orbital structure, spin or pseudospin structure, and possibly band indices. Introducing Hubbard–Stratonovich fields \(\Delta_a\) gives a functional integral over the pairing fields and fermions.

After integrating out the fermions, one obtains an effective action or thermodynamic potential,

\[
S_{\mathrm{eff}}[\boldsymbol\Delta]
=S_{\mathrm{pair}}[\boldsymbol\Delta]
-\operatorname{Tr}\ln G^{-1}[\boldsymbol\Delta],
\]

up to convention-dependent factors associated with Nambu doubling and the normalization of the functional integral.

For a static equilibrium problem, the corresponding effective free energy is the object to minimize. One should retain the interaction or Hubbard–Stratonovich contribution as well as the fermionic quasiparticle contribution; omitting the former generally gives an incorrect condensation energy.

### 6.2 Quadratic order and pair susceptibility

Expanding around the normal state gives

\[
F_{\mathrm{eff}}=F_n+
\sum_{ab,\mathbf q}
\Delta_a^*(\mathbf q)
\,\mathcal L^{-1}_{ab}(\mathbf q,T)\,
\Delta_b(\mathbf q)
+F_4+\cdots.
\]

A common convention is

\[
\mathcal L^{-1}_{ab}(\mathbf q,T)
=(V^{-1})_{ab}-\Pi_{ab}(\mathbf q,T),
\]

where \(\Pi_{ab}\) is the pair-susceptibility matrix. The exact sign and prefactors depend on the definition of \(V\), \(P_a\), and \(\Pi\), but the physical criterion is invariant:

\[
\boxed{\text{The normal state becomes unstable when the lowest eigenvalue of }
\mathcal L^{-1}(\mathbf q,T)\text{ reaches zero.}}
\]

At zero momentum, the eigenvector of the softest eigenvalue identifies the leading linearized pairing combination. If two eigenvalues become small at comparable temperatures, both modes may need to be retained in the GL theory.

Expand the soft eigenvalue at small momentum:

\[
\lambda_{\min}(\mathbf q,T)
\simeq a(T)+K_{ij}q_iq_j+\cdots.
\]

This gives the quadratic GL coefficient and the leading gradient stiffness, provided the expansion is analytic and the relevant mode is isolated. If the minimum occurs at nonzero \(\mathbf Q\), expand around that momentum instead.

### 6.3 Quartic order

The fourth-order term comes from the four-pair-field contribution to the fermionic effective action. For a single channel it produces \(\beta|\Delta|^4/2\); for several channels it produces all allowed cross-couplings and relative-phase-sensitive invariants.

In practical calculations, one can obtain these coefficients in two complementary ways:

- **diagrammatic expansion:** evaluate the appropriate fermionic loop diagrams with four pairing vertices;
- **direct free-energy expansion:** compute the microscopic thermodynamic potential for small trial amplitudes and fit the symmetry-allowed polynomial.

The diagrammatic route is best for analytical interpretation and controlled approximations. The direct route is useful for numerical BdG calculations, provided the free-energy expression is correct and the fit is performed in a sufficiently small-amplitude regime.

### 6.4 A practical numerical extraction protocol

For a microscopic lattice or continuum model:

1. Choose a complete set of candidate pairing form factors and internal structures.
2. Construct the linearized gap equation or pair-susceptibility matrix.
3. Diagonalize it over temperature, momentum, and any tuning parameter.
4. Identify all soft or nearly soft modes, not only the single leading eigenvector.
5. Build the GL functional from the symmetry-allowed invariants of those modes.
6. Evaluate the microscopic thermodynamic potential for controlled small amplitudes.
7. Fit the quadratic, quartic, and, when necessary, higher-order coefficients.
8. Check that the fitted functional reproduces independently computed minima and condensation energies.

A robust fit should use several amplitudes and phases, not only a single ray in order-parameter space. For a two-component field, sample configurations such as \((\eta,0)\), \((0,\eta)\), \((\eta,\eta)\), and \((\eta,i\eta)\). These configurations distinguish amplitude couplings from relative-phase couplings.

For example, write a two-component fit as

\[
f=\alpha_1x+\alpha_2y+\frac{\beta_1}{2}x^2
+\frac{\beta_2}{2}y^2+\beta_{12}xy
+2\gamma xy\cos(2\theta),
\]

where \(x=|\eta_1|^2\), \(y=|\eta_2|^2\), and \(\theta=\arg\eta_2-\arg\eta_1\). For equal magnitudes, the real configuration \(\theta=0\) and the chiral configuration \(\theta=\pi/2\) give opposite signs for the phase-sensitive contribution. Their energy difference isolates \(\gamma\), while comparisons with the single-component configurations determine the self- and amplitude cross-couplings. This is a useful way to design numerical trial states so that each independent GL coefficient is identifiable.

## 7. GL theory for multiband and Kramers-degenerate systems

In multiband or Kramers-degenerate systems, the pairing field can be a matrix in orbital, band, spin, or pseudospin space. A useful general starting point is

\[
\widehat\Delta(\mathbf k)=\sum_a\eta_a\,\widehat\Gamma_a(\mathbf k),
\]

where \(\widehat\Gamma_a(\mathbf k)\) are basis matrices for pairing channels and \(\eta_a\) are their complex amplitudes.

The channel basis must respect Fermi antisymmetry,

\[
\widehat\Delta(\mathbf k)
=-\widehat\Delta^T(-\mathbf k),
\]

in a consistent basis convention. In a degenerate subspace, a basis change can mix the internal components; intermediate matrix elements and component labels must therefore be handled covariantly.

A practical route is:

1. specify the normal-state Hamiltonian and its symmetries;
2. construct the allowed pairing matrices;
3. project the interaction into the relevant low-energy bands or subspace when justified;
4. calculate the matrix pair susceptibility in the chosen channel basis;
5. find its soft eigenvectors and eigenvalues;
6. retain every nearly degenerate mode;
7. calculate the quartic and gradient couplings in that reduced space.

### 7.1 Where quantum geometry can enter

Quantum geometry is not an extra GL term that should be inserted by hand. It can enter the microscopic coefficients when the fermionic response involves momentum-dependent Bloch eigenvectors, interband matrix elements, or a projected pairing problem.

For example, the pair-susceptibility kernel can contain overlaps between Bloch states at \(\mathbf k\) and paired momenta, and its momentum expansion can depend on the variation of the Bloch basis. In suitable multiband or flat-band settings, quantum-metric contributions can therefore affect the pair susceptibility, gradient stiffness, and superfluid response.

The correct procedure is to derive the coefficient from the microscopic model and then identify its geometric content. The presence, size, and sign of a geometric contribution depend on the pairing structure, band separation, occupations, and approximation. It is not universally equal to a quantum metric or determined by geometry alone.

**A useful research question:** does the quantum geometry change only the numerical value of the leading quadratic coefficient, or does it alter the relative ordering of pairing channels, the gradient anisotropy, or the quartic couplings that select the superconducting state? These are physically different effects and should be evaluated separately.

## 8. Free energy, effective action, and self-consistency: do not confuse them

These objects are closely related but answer different questions.

### 8.1 Equilibrium GL free energy

The static GL free energy \(F[\eta]\) is a thermodynamic functional. Its global minimum determines the equilibrium phase within the approximation. Comparing free energies is essential when several candidate superconducting states coexist as local minima.

### 8.2 Effective action

The effective action contains space- and imaginary-time-dependent fields,

\[
S_{\mathrm{eff}}[\eta(\mathbf r,\tau)].
\]

For a static configuration in thermal equilibrium, the Euclidean action is related to the free energy by a factor of inverse temperature, \(S_E=\beta F\), with \(\beta=1/(k_BT)\), under the usual convention. Frequency-dependent terms encode dynamics and cannot generally be inferred from the static free energy alone.

### 8.3 Gap equation and self-consistency

The microscopic self-consistency equation is a stationarity condition for a mean-field thermodynamic potential. Near a continuous transition, its linearization gives the quadratic instability condition and hence the GL transition temperature. Away from the transition, it can contain nonlinear information that is not captured by a low-order GL expansion.

A practical distinction:

- use the **linearized gap equation** to locate candidate continuous instabilities;
- use the **quartic and higher GL terms** to select among nearly degenerate states near the transition;
- use the **full mean-field thermodynamic potential** to compare candidate states further below \(T_c\);
- use a **time-dependent effective action or dynamical theory** for collective-mode frequencies, damping, and nonequilibrium evolution.

## 9. Turning a research question into a GL calculation

This section is a reusable workflow. It is often more valuable in practice than memorizing a particular GL functional.

### Step 1. State the physical question precisely

Examples:

- Which pairing channel becomes unstable first?
- Does a subleading channel condense at a lower temperature?
- Does the system favor a real \(s+d\) state or a time-reversal-breaking \(s+id\) state?
- Do superconductivity and nematicity coexist?
- Does the leading pairing instability occur at zero or finite momentum?
- Does band geometry change the transition temperature, gradient stiffness, or competition between channels?

A GL calculation should be designed to answer one or more of these questions, not simply to produce a polynomial.

### Step 2. Identify the order parameters and their symmetries

List every relevant field and determine its transformation under:

- global or electromagnetic \(U(1)\);
- lattice translations and point-group operations;
- time reversal;
- inversion or other spatial symmetries;
- spin, pseudospin, orbital, or band-basis transformations.

For a multicomponent pairing field, write its basis functions or matrices explicitly. State whether the components are symmetry partners, different irreducible representations, different bands, or different momenta.

### Step 3. Determine the quadratic instability first

Construct the normal-state susceptibility or quadratic kernel. Diagonalize it rather than inspecting only diagonal entries. Record:

- the critical temperature of each eigenmode;
- the corresponding eigenvector;
- its momentum;
- degeneracies or near-degeneracies;
- how the eigenvalues evolve with tuning parameters.

The leading eigenvalue determines the first continuous instability, but it does not by itself determine the stable ordered state when multiple components are degenerate or nearly degenerate.

### Step 4. Construct the complete symmetry-allowed GL functional

Use the order-parameter transformation laws to enumerate independent invariants. Include quadratic mixing, quartic cross-couplings, phase-sensitive terms, gradient anisotropies, and couplings to external fields when allowed.

Check whether the functional is bounded from below. If the quartic sector is not positive definite, include higher-order terms before minimizing.

### Step 5. Determine coefficients, not just their signs by guesswork

Use microscopic diagrams, an effective-action expansion, or numerical free-energy fitting. Keep conventions fixed. Test sensitivity to fitting range, momentum grid, temperature, finite-size effects, and basis normalization.

When possible, compare coefficients obtained from two independent routes. For example, extract the quadratic coefficient from the susceptibility and compare it with a direct small-amplitude free-energy fit.

### Step 6. Minimize globally and test stability

For a small number of uniform components, parameterize amplitudes and relative phases and solve the stationarity equations. Then calculate the Hessian and compare all candidate free energies.

For spatially varying fields, discretize the functional or solve the Euler–Lagrange equations with physically justified boundary conditions. Check convergence with mesh spacing, system size, and boundary treatment.

### Step 7. Convert the minimum into physical predictions

Depending on the problem, calculate:

- transition temperatures and phase boundaries;
- order-parameter amplitudes and relative phases;
- broken symmetries and residual symmetry groups;
- condensation energy;
- supercurrent and electromagnetic response;
- coherence lengths and anisotropies;
- vortex or domain-wall textures;
- collective-mode masses from the quadratic fluctuation matrix;
- responses to strain, magnetic field, or other external sources.

### Step 8. State the regime of validity

A GL expansion is controlled near a continuous transition when the order parameter and gradients are small. It may be quantitatively unreliable far below \(T_c\), near a first-order transition without adequate higher-order terms, or when strong fluctuations invalidate mean-field behavior.

Always distinguish a symmetry-based phenomenological functional from coefficients derived within a particular microscopic approximation.

## 10. Three worked research patterns

### Example A. Which of two pairing channels wins?

Suppose the quadratic free energy is

\[
F_2=\alpha_s(T)|\eta_s|^2+\alpha_d(T)|\eta_d|^2.
\]

If \(\alpha_s\) reaches zero at a higher temperature, the \(s\)-channel is the first instability. This does **not** prove that the low-temperature state is purely \(s\)-wave. To answer that, retain the quartic terms:

\[
F_4=\frac{\beta_s}{2}|\eta_s|^4
+\frac{\beta_d}{2}|\eta_d|^4
+\beta_{sd}|\eta_s|^2|\eta_d|^2
+\tilde\beta(\eta_s^{*2}\eta_d^2+\mathrm{c.c.}).
\]

Then determine whether \(\eta_d\) appears below a second transition, whether the relative phase is real or complex, and whether the mixed solution is globally stable.

**What to calculate:** the two quadratic eigenvalues versus temperature, all independent quartic coefficients, candidate minima, and their free-energy differences.

### Example B. Does superconductivity compete with nematicity?

Use the coupled functional in Section 4. Determine the two bare transition lines from \(\alpha_\psi=0\) and \(\alpha_\phi=0\). Then calculate the coexistence solution and compare it with the pure phases.

A positive \(\gamma\) suppresses coexistence but does not automatically forbid it. The strength of the coupling and the quartic self-interactions determine whether a stable coexistence region exists. A negative \(\gamma\) favors simultaneous order but still requires a bounded potential.

**What to calculate:** the full phase diagram in the two tuning parameters, the Hessian of each stationary solution, and the condensation energy in each phase.

### Example C. Is the pairing instability at finite momentum?

Compute the momentum-dependent quadratic kernel \(\mathcal L^{-1}(\mathbf q,T)\). Find the global minimum of its lowest eigenvalue over the Brillouin zone or continuum momentum space.

If the minimum is at \(\mathbf Q\neq0\), expand around \(\mathbf Q\). If several symmetry-related minima occur, introduce one complex amplitude for each wave vector and derive the quartic momentum-conserving couplings.

**What to calculate:** the full momentum dependence of the pairing susceptibility, the symmetry-related wave-vector star, quartic couplings, and the single-\(Q\) versus multi-\(Q\) free-energy comparison.

## 11. Common mistakes and diagnostic checks

1. **Writing terms before defining the symmetry.** This can omit allowed invariants or include forbidden ones. Start from transformation laws.
2. **Using one component when several modes are soft.** Check the full susceptibility eigenvalue spectrum and retain nearly degenerate eigenmodes.
3. **Stopping at the quadratic instability.** The quadratic term finds the onset; quartic and higher terms select the state.
4. **Comparing only gap magnitudes.** Relative phases can distinguish time-reversal-preserving and time-reversal-breaking states.
5. **Minimizing without checking the Hessian.** A stationary point may be a saddle or metastable state.
6. **Ignoring stability of the polynomial.** Verify boundedness of the quartic form or include sixth-order terms.
7. **Mixing conventions.** Track the normalization of \(\Delta\), the charge \(q_*\), factors of \(1/2\), and units.
8. **Using the quasiparticle spectrum alone as the free energy.** Include the interaction/Hubbard–Stratonovich contribution and the correct Nambu normalization.
9. **Calling a static free energy an action.** Dynamics require frequency- and time-dependent terms.
10. **Over-interpreting a near-\(T_c\) expansion.** Validate predictions against the full microscopic theory away from the transition.
11. **Adding a quantum-metric term by intuition.** Derive the microscopic response first, then identify geometric contributions.
12. **Ignoring fluctuations.** Near a critical region, mean-field GL predictions may require fluctuation corrections.

A good numerical implementation should pass at least four checks: symmetry under allowed transformations, gauge invariance, boundedness/stability, and agreement with an independent microscopic calculation in the small-order-parameter regime.

## 12. Suggested calculation template

For a new project, the following compact record is useful:

| Item | What to record |
|---|---|
| Normal-state symmetry | Space group, point group, time reversal, inversion, internal symmetries |
| Order parameters | Fields, basis functions/matrices, momenta, transformation laws |
| Quadratic kernel | Matrix \(\mathcal L^{-1}_{ab}(\mathbf q,T)\), eigenvalues and eigenvectors |
| Quartic invariants | Complete independent basis and coefficient convention |
| Gradient sector | Tensor \(K^{ij}_{ab}\), anisotropy, possible Lifshitz terms |
| Microscopic input | Interaction, band structure, projectors, Green functions, cutoff |
| Minimization | Candidate phases, amplitudes, relative phases, Hessian, free energies |
| Predictions | Phase boundaries, response, stiffness, coherence lengths, collective modes |
| Validation | Gauge/symmetry checks, fitting stability, finite-size and convergence checks |
| Validity | Temperature range, fluctuation regime, approximations and limitations |

## 13. Further reading

These references provide complementary viewpoints: the original phenomenological theory, the microscopic BCS connection, and the symmetry-based treatment of unconventional superconductivity.

1. **V. L. Ginzburg and L. D. Landau**, “On the Theory of Superconductivity,” *Zh. Eksp. Teor. Fiz.* **20**, 1064 (1950). The original phenomenological formulation.
2. **L. P. Gor'kov**, “Microscopic Derivation of the Ginzburg–Landau Equations in the Theory of Superconductivity,” *Sov. Phys. JETP* **9**, 1364 (1959). The microscopic connection to BCS theory.
3. **M. Sigrist and K. Ueda**, “Phenomenological Theory of Unconventional Superconductivity,” *Rev. Mod. Phys.* **63**, 239 (1991). A foundational review of symmetry classification and multicomponent GL theory. [https://doi.org/10.1103/RevModPhys.63.239](https://doi.org/10.1103/RevModPhys.63.239)
4. **M. Tinkham**, *Introduction to Superconductivity*, 2nd ed. A standard reference for the conventional GL equations, electromagnetic response, and vortices.
5. **P. G. de Gennes**, *Superconductivity of Metals and Alloys*. A classic treatment of the GL framework, interfaces, and spatially varying superconductivity.
6. **T. Tsuneto**, *Superconductivity and Superfluidity*, chapter on Ginzburg–Landau theory. A useful discussion of the functional viewpoint and fluctuation extensions. [Cambridge University Press](https://doi.org/10.1017/CBO9780511599859.007)
7. **R. L. Frank, C. Hainzl, R. Seiringer, and J. P. Solovej**, “Microscopic Derivation of Ginzburg–Landau Theory,” *J. Amer. Math. Soc.* **25**, 667–713 (2012). A rigorous microscopic derivation. [arXiv:1102.4001](https://arxiv.org/abs/1102.4001)

---

## 14. The most important takeaway

GL theory is best used as a **bridge between symmetry, microscopic instability, and observable consequences**:

\[
\boxed{
\text{symmetry}
\;\longrightarrow\;
\text{allowed invariants}
\;\longrightarrow\;
\text{microscopic coefficients}
\;\longrightarrow\;
\text{global minimum}
\;\longrightarrow\;
\text{physical predictions}.
}
\]

For practical research, the decisive step is often not solving the GL equations. It is choosing the correct order-parameter space, retaining all relevant soft modes, and calculating the couplings that select the phase. Once those choices are made carefully, GL theory becomes a systematic tool for turning a microscopic model into a phase diagram and a set of testable predictions.
