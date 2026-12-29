// Each entry contains a concept, a practice prompt, the answer (and optional distractors),
// an explanation, and references to the master-paper question order used by this app.
const outline=`
#0
Grammar, tenses, articles and agreement|Choose the article in “She designed ___ FPGA interface.”|an/a/the only/no article|FPGA begins with the vowel sound “eff”. Choose an by sound rather than by spelling.|20-1 20-2 21-5 22-1 23-8 25-2
Vocabulary, idioms and phrases|A technician says a circuit works “on paper”. What does that suggest?|It works in theory/It uses paper insulation/It is patented/It has passed every test|The idiom distinguishes theoretical feasibility from evidence of practical success.|20-3 21-4 23-1 23-2 24-1 25-1 26-1 26-6
Reading comprehension|“Every prototype was tested. Only two passed.” Which claim is justified?|At least two were tested/Only two were tested/Every prototype passed/Exactly one failed|Both passing prototypes must have been tested. The total number of prototypes was never specified.|20-4 21-7 22-6
Narrative sequencing|Order the steps P “The fault disappeared”, Q “A wire broke”, R “We replaced it”.|QRP/RQP/PQR/QPR|Q introduces a broken wire. R refers back to it and P states the outcome.|20-6 24-6 25-6
#1
Data interpretation, graphs, tables and maps|On a map with scale 1 to 25,000, two sites are 6 cm apart. Find the actual distance in km.|1.5|The map represents 150,000 cm. Divide by 100,000 cm per km.|20-10 21-9 23-7 24-8 25-9
Estimation, ratios and percentages|Three identical devices cost ₹720 after a 20% discount. Find the original price per device in rupees.|300|Recover the original total by dividing 720 by 0.8. Divide ₹900 by three.|21-1 22-2 23-9 24-3 25-10
Powers, logarithms and series|If log₂(x) + log₂(x−2) = 3, what is x?|4|The product x(x−2) is 8. The roots are 4 and −2, and only 4 lies in the logarithms’ domain.|20-5 20-9 21-2 22-7 24-4 24-5 25-3 25-5 26-4
Geometry and mensuration|A cylinder’s radius doubles while its height is halved. Find the new volume divided by the old volume.|2|Volume is proportional to r²h. The factor is 2² × 0.5.|20-7 20-8 21-8 22-3 22-8 25-7 26-8 26-9
Counting, permutations, elementary statistics and probability|From four labelled cards, two are drawn without replacement. Find the probability of including card 1.|0.5|Three of the six unordered pairs contain card 1. Each pair has the same probability.|23-3 23-4
#2
Deduction, induction and formal logic|All A are B. No B is C. Which is certain?|No A is C/Some C are A/All C are B/Every B is A|A is a subset of B. Since B has empty intersection with C, so does A.|21-6 22-9 23-6 24-2 26-2 26-5 26-7
Analogy and numerical relations|For each step of a pattern, replace n by 2n + 1. Starting from 2, find the value after four steps.|47|The successive values are 5, 11, 23 and 47.|25-4
Translation, rotation, scaling and reflection|Reflect (3,−2) in the y-axis and rotate the result 90° counterclockwise about the origin. Find the final x coordinate.|2|Reflection gives (−3,−2). A counterclockwise quarter turn maps (x,y) to (−y,x), giving (2,−3).|21-3 22-10 24-9 26-10
Folding, cutting, grouping and 2D or 3D patterns|Fold a square sheet in half twice at right angles. Punch one hole through all layers away from folds and edges. How many holes appear after unfolding?|4|Each fold doubles the layers. The off-fold hole has four distinct images.|21-10 22-4 22-5 23-5 23-10 24-7 24-10 25-8 26-3
#3
Vector spaces, bases and independence|Find the dimension of the subspace of R⁴ satisfying x₁+x₂+x₃+x₄=0.|3|The single independent linear constraint eliminates one free coordinate. The remaining three coordinates form a parametrization.|20-11 21-26 22-37 24-30 25-59
Rank, existence and uniqueness|A consistent system has 6 unknowns and rank 4. How many free variables are there?|2|Consistency rules out a contradictory row. Rank gives the number of pivots, so 6−4 variables are free.|20-36 22-12 23-11 25-11
Matrix algebra and determinants|For a real square A with det A=−3, find det(AᵀA).|9|The determinant of a product factors and transposition preserves the determinant. Multiply −3 by −3.|23-38 26-11 26-26
Eigenvalues and eigenvectors|Av=−3v for nonzero v. Find the eigenvalue of A²+2A along v.|3|Substitute −3 into the matrix polynomial. The factor is 9−6=3.|21-46 23-15 24-55
#4
Mean value theorems, integration and Taylor series|For f(x)=x² on [1,5], find the point c in the mean value theorem.|3|The secant slope is (25−1)/4=6. Set 2c=6.|22-45 25-12 25-51 26-36
Partial derivatives, extrema and multiple integrals|Evaluate the integral of 2x over 0 ≤ y ≤ x ≤ 3.|18|Integrate first with respect to y. This gives 2x². Integrating from 0 to 3 yields 18.|20-13 20-61 22-36 22-53 23-55 25-25 26-61
Linear ODEs, Euler–Cauchy, homogeneous and particular solutions|For x²y″−2xy′+2y=0, insert y=xʳ. Find the larger root r.|2|The indicial equation r(r−1)−2r+2=0 factors as (r−1)(r−2).|20-14 20-37 21-12 24-11 25-32
Separable equations, PDEs and initial or boundary conditions|For uₜ = 3uₓₓ with u(x,0)=sin(2x) and zero endpoints at 0 and π, find k if u=exp(−kt)sin(2x).|12|The spatial second derivative contributes −4. The time derivative contributes −k. Equality requires k=12.|22-25
Variation of parameters|For y″+y=sin x, take y₁=cos x and y₂=sin x. Under variation of parameters, find u₁′ at π/2.|-1|The Wronskian is 1. For a normalized second-order equation u₁′=−y₂g/W, giving −sin²x.|
Analytic functions and Cauchy integral formula|For a positively oriented unit circle, evaluate ∮ exp(z)/z dz divided by 2πi.|1|Cauchy’s formula returns exp(0)=1 because the numerator is analytic throughout the disk.|23-13 23-14 25-52
Laurent series, residues and complex integration|Find the residue of exp(3z)/z² at z=0.|3|Expand the exponential as 1+3z+… . Division by z² makes 3 the coefficient of 1/z.|21-36 22-32 24-43 20-21
Vector calculus, gradients and path integrals|Find the line integral of ∇(x²+y²) from (1,0) to (3,4) along any smooth path.|24|The gradient theorem gives the final potential minus the initial potential, or 25−1.|23-12 23-37 24-25 24-36 24-54 26-12
#5
Mean, median, mode and standard deviation|Find the population standard deviation of 2, 2, 4, 4.|1|The mean is 3 and every squared deviation is 1. Divide their sum by four and take its square root.|22-31 25-58
Binomial, Poisson and exponential distributions|A Poisson variable has mean 2. Find P(X=2) divided by P(X=1).|1|In the Poisson probability ratio the exponential cancels. The remaining ratio is 2/2.|23-36
Normal distribution|X is normal with mean 8 and variance 9. What is the standard normal z score at X=14?|2|Subtract 8 and divide by standard deviation 3, not variance 9.|
Combinatorics, joint and conditional probability|Two fair dice are rolled. Given their sum is 7, what is the probability the first die is even?|0.5|There are six ordered pairs with sum 7. Three begin with an even number.|20-35 20-64 21-37 22-48 24-33 25-13
Correlation and linear regression|Cov(X,Y)=6 and Var(X)=4. Find the least-squares slope of Y on X with an intercept.|1.5|The fitted slope equals covariance divided by the predictor variance, or 6/4.|21-13 26-38
#6
Node and mesh analysis|Two mesh currents obey 3I₁−I₂=5 and −I₁+2I₂=0. Find I₂ in A.|1|The second equation gives I₁=2I₂. Substitution gives 5I₂=5.|21-28 21-29 22-13 23-32 24-31 25-19
Superposition and reciprocity|When applying superposition, what replaces a deactivated independent current source?|Open circuit/Short circuit/Unit resistance/Dependent voltage source|A zero current source imposes zero branch current. Dependent sources remain active.|22-14 26-30
Thevenin, Norton and maximum power|A source has 8 V open circuit and 2 A short circuit. Find the maximum load power in watts.|4|The equivalent resistance is 4 Ω. A matched 4 Ω load receives half the voltage, so P=4²/4.|20-19 24-62
Wye and delta conversion|A star has arms 2, 3 and 6 Ω. Find the equivalent delta edge joining the 2 Ω and 3 Ω terminals, in Ω.|6|Add the adjacent arms and their product divided by the opposite arm. This gives 2+3+6/6=6.|
#7
Sinusoidal steady state, phasors and complex power|An RMS voltage of 100 V drives a current of 2 A lagging by 60°. Find the real power in watts.|100|The complex power uses the conjugate current. Its real part is 100×2×cos 60°.|20-26 20-38 22-39 25-20 25-39 26-31 26-39
RC and RL switching|A 2 µF capacitor initially at 8 V discharges through 1 kΩ. At what time in ms is the voltage 8/e V?|2|Exponential decay reaches 1/e after one time constant. Here RC=2 ms.|20-40 21-38 21-48 23-35 23-44 24-32
RLC resonance and damping|For a series RLC with L=1 H and C=0.25 F, find the resistance in Ω for critical damping.|4|Critical damping requires R=2√(L/C)=4 Ω.|23-18 26-23
Laplace circuit analysis and frequency response|A series RC low-pass has RC=0.25 s. Find its pole in inverse seconds.|-4|Using capacitor impedance 1/(sC) gives 1/(1+sRC). Set its denominator to zero.|21-57 22-38
#8
Impedance and admittance parameters|A reciprocal two-port has Z₁₁=5, Z₂₂=4 and Z₁₂=2 Ω. Find Y₁₂ in siemens.|-0.125|Invert the Z matrix. Its determinant is 20−4=16 and the off-diagonal entry of the inverse is −2/16.|20-25 21-39 24-60 25-40
Transmission parameters and cascades|A series 4 Ω resistor is followed by a shunt 0.5 S conductance. Find A of the combined chain matrix.|3|Multiply the series and shunt matrices in order. The top-left entry is 1+ZY=3.|26-51
Terminated networks and port equivalents|With Z₁₁=5 Ω, Z₁₂=Z₂₁=2 Ω and Z₂₂=3 Ω, find the input resistance with a 1 Ω load.|4|Eliminate port 2 using V₂=−I₂. The resistance is 5−4/(3+1)=4 Ω.|20-56 22-54 23-33 23-46
#9
LTI properties, causality and stability|Which property fails for y(t)=x(t+1)?|Causality/Linearity/Time invariance/BIBO stability|The system depends on an input one second into the future. It is a bounded, fixed time shift.|20-15 22-46 23-26
Impulse response and convolution|Convolve [1,2] and [3,4] starting at index zero. Find sample 1.|10|At index 1 the overlapping products sum to 1×4 + 2×3.|21-50 22-33 23-58 24-21 25-17
Periodicity and signal energy|A finite-energy signal of energy 6 is changed to 2x(3t). Find the new energy.|8|Amplitude scaling multiplies energy by four and time compression divides by three.|24-56 26-43
Frequency response, group and phase delay|A filter has phase φ(ω)=−4ω+0.2 radians. Find its group delay in seconds.|4|Group delay is −dφ/dω. The constant phase offset drops out. Phase delay instead uses −φ/ω.|26-47
#10
Continuous Fourier series and transform|A real even signal has complex Fourier coefficient c₂=3. Find c₋₂.|3|Real signals have conjugate symmetry. The conjugate of 3 is 3.|20-62 21-49 22-15 23-28 23-29 23-47 23-49 23-50 25-18 25-55 26-37 26-46 26-58
Nyquist sampling and reconstruction|A 13 kHz tone is ideally sampled at 10 kHz. Find the frequency reconstructed in the first Nyquist zone in kHz.|3|Shift the spectrum by one sampling frequency. The difference 13−10 falls inside 0 to 5 kHz.|20-39 21-14 24-44 24-48 25-38 26-15
DTFT and DFT|At Ω=π, find the DTFT of [1,2,3] indexed from zero.|2|At π the weights alternate +1 and −1. The sum is 1−2+3=2.|21-15 21-51 22-55 23-48 24-59
#11
Laplace transforms and poles|Find the final value of a causal signal with transform 6/[s(s+2)].|3|The only pole of sX(s) is −2, so the final value is its limit 6/2 at zero.|26-13
z-transform, zeros and convergence|A right-sided exponential has ratio 0.8. Which region of convergence is correct?|Outside radius 0.8/Inside radius 0.8/Only the unit circle/Entire plane|The geometric series converges when the magnitude of 0.8/z is below one.|20-63 24-24 25-27 26-16
FIR design and linear phase|A symmetric FIR filter has 11 taps. Find its group delay in samples, away from response zeros.|5|Symmetric coefficients give linear phase with delay (N−1)/2. This equals 5 samples.|20-24
IIR design and bilinear transform|Map the pole s=−2 by z=(1+sT/2)/(1−sT/2) with T=0.25 s. Find the digital pole.|0.6|The numerator is 0.75 and denominator is 1.25. The stable analog pole maps inside the unit circle.|

#12
Energy bands, doping and carrier equilibrium|In silicon, nᵢ=10¹⁰ cm⁻³ and n=2×10¹⁵ cm⁻³ at equilibrium. Find p in cm⁻³.|50000|Use mass action p=nᵢ²/n. The quotient is 10²⁰/(2×10¹⁵).|20-16 21-17 22-16 22-17 23-16 23-17 23-61 24-22 24-63 25-31
Direct and indirect band gaps|Why is a direct-gap material preferred for efficient LEDs?|Photons can be emitted without phonon assistance/It has no valence band/Electrons cannot recombine/Its band gap must be zero|The conduction minimum and valence maximum occur at the same crystal momentum, facilitating radiative transitions.|26-54
Drift, diffusion, resistivity and mobility|Electron and hole conductivities are 4 and 1 S/m. Find total resistivity in Ω m.|0.2|Both carriers conduct in parallel. Add conductivities to obtain 5 S/m and take its reciprocal.|22-56 23-56 24-26 25-46 25-48 26-64
Generation, recombination, Poisson and continuity equations|Under uniform steady excess generation 10¹⁸ cm⁻³ s⁻¹ and lifetime 2 µs, find excess density in units of 10¹² cm⁻³, ignoring transport.|2|Continuity balances generation against excess density divided by lifetime. Multiply the rate by 2×10⁻⁶ s. Poisson’s equation separately relates potential curvature to net charge.|21-16 22-47 20-17
#13
PN junction and depletion region|In an abrupt junction the donor density is four times the acceptor density. Find the ratio of p-side to n-side depletion widths.|4|Neutrality requires Nₐxₚ=Nᴅxₙ. Depletion extends farther on the more lightly doped side.|20-41 21-52 25-63 26-25
Zener breakdown and regulation|At 5 V a Zener absorbs 25 mW. Find the reverse current magnitude in mA.|5|Divide the power in mW by voltage in volts to obtain mA.|24-35 26-14
Photodiodes, LEDs and solar cells|A photodiode has responsivity 0.5 A/W at the incident wavelength. Find the photocurrent in µA for 12 µW.|6|Multiply responsivity and optical power. In photovoltaic operation a solar cell delivers power to an external load.|20-44 24-65
#14
BJT operation and current gain|Find α for a BJT with β=99.|0.99|Divide collector current by emitter current. With one unit of base current the collector and emitter currents are 99 and 100 units.|20-43 24-52 26-29
MOS capacitor and threshold|If the oxide thickness is halved without changing dielectric or area, what is the ratio of new to old oxide capacitance?|2|Cox=εA/tox. Halving the denominator doubles the capacitance.|20-42 21-40 22-34 23-19 24-61
MOSFET regions and characteristics|An enhancement NMOS has VGS=2 V, VT=0.5 V and VDS=1 V. Identify its long-channel operating region.|Triode/Saturation/Cutoff/Breakdown|The positive overdrive is 1.5 V and VDS is smaller, so the channel has not pinched off.|21-54 22-18 22-20 22-40 24-64 26-60
MOSFET scaling|All dimensions and voltages halve under ideal constant-field scaling. Find the ratio of the new gate switching energy to the old value.|0.125|Gate area scales by 1/4 and oxide thickness by 1/2, so capacitance halves. Switching energy scales as CV², hence 1/8.|
#15
BJT and MOS bias circuits|An NPN base divider has a 2.7 V Thevenin source and 10 kΩ equivalent resistance. For β=99, RE=1 kΩ and VBE=0.7 V, find emitter current in mA, assuming active operation.|1.818|The base loop gives IB=2/(10+100) mA. Multiply by β+1 to get 1.818 mA.|20-45 25-22 25-47 26-50 20-54
Small-signal amplifiers and loading|A common-source stage has gm=2 mS, RD=4 kΩ and ro=4 kΩ. Find its signed unloaded gain without degeneration.|-4|The effective resistance is 2 kΩ. A positive gate change lowers the drain voltage, giving −gmR.|20-47 21-18 22-59 23-21 24-51 25-21 25-30
AC coupling and frequency response|A 1 µF coupling capacitor connects an ideal source to a 1 kΩ load. Find the lower corner in rad/s.|1000|The high-pass pole magnitude is 1/(RC). Here RC=10⁻³ s.|24-17 25-34
Current mirrors and differential pairs|A matched long-channel MOS mirror has a 3 to 1 output-to-reference width ratio and equal lengths. For reference current 40 µA, find the output in µA, ignoring channel length modulation.|120|Both saturated devices share overdrive. Current scales with W/L, so the output is three times the reference.|23-64 25-43
#16
Op-amp amplifiers and summers|An ideal inverting summer has a 20 kΩ feedback resistor. The 1 V and −1 V inputs use 10 kΩ and 20 kΩ respectively. Find the output in V.|-1|The two signed output contributions are −2 V and +1 V. Sum them at the virtual ground.|20-28 21-19 21-20 23-39 24-18 25-29 26-17 26-18 26-53 26-62
Differentiators and integrators|An inverting integrator has RC=2 ms. The input rises linearly from 0 to 4 V over 2 ms. Starting at zero, find the final voltage.|-2|The triangular input area is 4 V ms. Multiply by −1/RC to obtain −2 V.|21-55 20-51
Miller compensation and phase margin|A capacitor of 2 pF bridges an inverting stage of gain −19. Find the equivalent input capacitance in pF by Miller’s theorem.|40|Multiply by 1−Av to obtain 2×20 pF. Increasing the input capacitance can establish a dominant pole and improve phase margin.|
#17
Diode clipping, clamping and rectification|An ideal clamper shifts a sinusoid ranging from −3 to +3 V so its negative peak is zero. Find its new positive peak in V.|6|An ideal clamp adds a DC offset of 3 V and preserves the 6 V peak-to-peak swing.|20-27 21-53 22-41 22-57 23-40 25-57 25-61 26-65 24-23
Active filters and analog switches|A second-order active low-pass filter has a constant numerator. What is its asymptotic high-frequency slope in dB per decade?|-40|Each excess pole contributes −20 dB per decade. Two poles and no finite zeros give −40.|20-46 22-26 22-42
Schmitt trigger and positive feedback|A symmetric non-inverting feedback divider samples 0.2 of a comparator output that switches at ±12 V. For an inverting Schmitt trigger, find the hysteresis width in V.|4.8|The reference switches between −2.4 V and +2.4 V. Subtract the lower threshold from the upper one.|20-18 24-49
Oscillators and loop gain|A Wien network has zero phase and attenuation of one third at resonance. Find the ideal amplifier gain for a steady sinusoid.|3|The loop must return a sinusoid of the same amplitude and phase, so the gain must cancel the 1/3 attenuation.|23-22 24-50
#18
Boolean algebra and Karnaugh maps|Simplify AB + AB′ + A′B.|A OR B/A AND B/A XOR B/NOT A|The first pair reduces to A. Absorb A′B using A+A′B=A+B.|22-27 24-19 25-23 26-56
Gates and static CMOS|Count transistors in a conventional complementary static CMOS three-input NAND, excluding input buffers.|6|Three nMOS devices form the series pull-down and three pMOS devices form its parallel dual.|22-28 26-20
Arithmetic circuits and code converters|A full adder receives A=1, B=0 and carry-in=1. Interpret carry-out and sum together as a two-bit unsigned number. Find its decimal value.|2|The integer sum is two. An even number of ones makes the sum bit zero and the carry bit one.|25-24
Multiplexers, encoders and decoders|Implement an 8-to-1 multiplexer solely from 2-to-1 multiplexers in a tree. How many are needed?|7|The three layers require four, then two, then one device.|20-20 21-41 22-19 22-49 23-23 24-40 24-41 26-48
#19
Latches and flip-flops|A JK flip-flop starts with Q=0 and J=K=1. Find Q after seven active edges.|1|The toggle input combination complements the state at each edge. An odd number of toggles changes zero to one.|24-42 26-35
Counters and shift registers|An 8-bit shift register starts at 00000001. It shifts left three times with zero fill. Find its final decimal value.|8|Each shift doubles the unsigned value in the absence of overflow. After three shifts the one is in bit 3.|21-56 22-43 23-63 25-45 26-49
Finite state machines|What is the minimum number of flip-flops needed to encode 17 distinct states?|5|Four bits encode only 16 states. Five give 32 available codes.|20-49 26-27
Setup, hold, propagation and critical path delay|A register path has minimum clock-to-Q of 1 ns, contamination delay of 2 ns and hold requirement of 4 ns. At zero skew, how many ns of additional minimum delay are needed?|1|The earliest arrival is 3 ns. Hold requires at least 4 ns. Inserting 1 ns meets the constraint, subject to a new setup check.|20-60 23-34 25-62
#20
Binary, signed integers and floating point|A normalized binary floating-point value has sign 1, unbiased exponent 3 and significand 1.01₂. Find its decimal value.|-10|The significand is 1.25. Multiply by 2³ and negate because the sign bit is set.|20-30 20-48 21-21 21-30 24-29 26-45
Sample and hold, ADC and DAC|A hold capacitor of 100 pF has 2 nA leakage for 10 µs. Find the droop magnitude in mV.|0.2|Use ΔV=IΔt/C. Substitution gives 2×10⁻⁴ V or 0.2 mV.|23-31 23-62 24-46 25-35 25-44 22-58
ROM, SRAM and DRAM|Which conventional memory cell needs periodic refresh while powered?|DRAM/SRAM/Mask ROM/EPROM|DRAM stores charge on a leaky capacitor. SRAM uses regenerative feedback and ROM retains stored information without refresh.|20-29 21-22 26-42
Machine instructions, addressing, ALU and datapath control|A byte-addressed pipeline uses base plus displacement addressing. Base is 0x1000 and the signed displacement is −16 bytes. Find the effective address in decimal.|4080|The address-generation ALU adds the signed immediate to 4096, giving 4080. Control selects the immediate as the second operand.|21-42 24-27
Instruction pipelining|A five-stage pipeline runs 12 instructions with a total of 3 stall cycles. How many cycles until the last instruction finishes?|19|The first result requires five cycles, and the next eleven would require eleven more. Add the three stalls.|23-24
#21
Feedback components, transfer functions and block diagrams|A forward path of gain 8 has negative feedback through a sensor of gain 0.25. Find closed-loop gain.|2.667|The loop gain is 2, so the closed-loop gain is 8/(1+2)=8/3.|21-23 23-42 25-56 26-19
Signal flow graphs and Mason’s rule|A signal flow graph has one forward path of gain 6. Two non-touching loops have gains −1 and −2 and both touch the path. Find overall gain.|1|The determinant is 1−(−1−2)+(−1)(−2)=6. No loop remains in the path cofactor, so gain is 6/6.|
Transient and steady-state response|A unity-feedback plant is 10/[s(s+2)]. Find the steady-state tracking error for a unit ramp.|0.2|The closed-loop polynomial is stable. Kv=lim sG(s)=5. Unit ramp error is 1/5.|20-65 22-50 22-60 23-41 26-40
#22
Routh–Hurwitz stability|Find the upper boundary of stable positive K for s³+4s²+3s+K.|12|The first Routh column is 1, 4, (12−K)/4, K. Positivity requires 0<K<12.|20-33 22-44 24-13 24-37 24-38 25-37 26-59
Nyquist stability|A loop has no poles on the imaginary axis or in the open right half-plane. For closed-loop stability, what net number of encirclements of −1 is required?|0|With P=0 and no target right-half-plane closed-loop zeros, the argument principle requires zero net winding about −1. The locus must avoid that point.|21-24 22-21
Root locus|The open-loop poles are 0, −2 and −6 and the only finite zero is −4. Find the centroid of the asymptotes.|-2|Subtract the zero sum from the pole sum and divide by the excess pole count. This gives (−8+4)/2.|20-50 22-22 25-26
PID controllers and compensation|An ideal PID has Kp=2, Ki=4 and Kd=1. Find its transfer function evaluated at s=2.|6|Use Kp+Ki/s+Kds. Each term is 2. The integral term increases low-frequency gain and the derivative term supplies phase lead.|21-58 25-36
#23
Bode plots, gain and phase margins|A loop has magnitude −12 dB at the phase crossover and only one crossover. Find its gain margin in dB.|12|The gain can increase by 12 dB before the magnitude reaches 0 dB at −180° phase.|20-59 23-25 23-57 24-12 25-16
Lead and lag compensators|Which compensator adds positive phase near crossover?|Lead/Lag/Pure delay/Ideal integrator|A lead compensator has its zero closer to the origin than its pole. The zero contributes phase first as frequency rises.|
State variables, state transition and solutions|For x′=−2x+6 and x(0)=1, find the steady-state value.|3|The homogeneous term decays because the eigenvalue is negative. Setting the derivative to zero gives x=3.|21-43 23-43 24-53 25-53 26-41

#24
AM spectra and coherent demodulation|An ideal DSB-SC signal m(t)cos(ωct) is multiplied by 2cos(ωct+60°) and low-pass filtered. Find the recovered gain relative to m(t).|0.5|The product contains a baseband term m(t)cos60° and a twice-carrier term. Filtering leaves half the message.|20-52 21-32 23-27 23-45 24-28 25-28
Angle modulation, FM spectra and demodulation|A sinusoidal FM signal has deviation 9 kHz and modulation index 3. Estimate Carson bandwidth in kHz.|24|The tone frequency is 9/3=3 kHz. Twice the sum of tone and deviation is 24 kHz.|20-57 21-59 22-51 25-14 26-57
Superheterodyne receivers|A 90 MHz station is tuned with a 10 MHz IF and high-side injection. Find the image in MHz.|110|The local oscillator is 100 MHz. Both 90 and 110 MHz are 10 MHz away, so the image is 110 MHz.|21-60
#25
PCM, DPCM and quantization|For a DPCM predictor equal to the last reconstructed sample, the prediction is 12 and the new sample is 9. Find the prediction error before quantization.|-3|DPCM quantizes the difference between input and prediction. Subtract 12 from 9.|21-34 21-62 22-64
ASK, PSK, FSK, QAM and bandwidth|A 16-QAM signal uses 500 kbaud and a rate-3/4 code. Find information throughput in Mbit/s.|1.5|There are four coded bits per symbol. This gives 2 Mbit/s coded and 1.5 Mbit/s of information. ASK changes amplitude, PSK phase and FSK frequency.|22-35 26-32
Inter-symbol interference and matched filters|For real AWGN with two-sided PSD N₀/2, a pulse has energy 5 and N₀=2. Find the maximum sample SNR.|5|A matched filter proportional to the time-reversed delayed pulse maximizes sample SNR at 2E/N₀. Zero ISI also requires zero combined pulse samples at other symbol instants.|24-14 26-22
MAP, ML detection, SNR and BER|Two hypotheses have equal likelihood for the observation but priors 0.8 and 0.2. What does MAP decide?|The first hypothesis/The second hypothesis/Always a tie/Always the lower-energy signal|MAP weights each likelihood by its prior. ML alone would tie here. Equal priors make the two rules equivalent.|20-58 21-63 22-63 24-45 25-41 26-44 26-63
Error correction and Hamming codes|How many check bits are needed for a standard single-error-correcting Hamming code with 11 data bits?|4|Require 2ʳ ≥ 11+r+1 for every single-bit syndrome plus no error. Three bits fail. Four bits provide exactly 16 syndromes.|20-22 21-44 22-62 25-33
CRC error detection|What is the number of appended check bits for a conventional CRC generator x⁵+x²+1?|5|The generator degree is five. The remainder has degree below five, so its coefficients fit in five bits including leading zeros.|24-47
#26
Random processes, autocorrelation and power spectral density|A real wide-sense stationary process has R(0)=10 and mean 2. Find its variance.|6|Zero-lag autocorrelation is mean square. Subtract the squared mean, 4. The Fourier transform of autocorrelation gives the power spectral density.|21-31 23-30 24-57 25-42
White noise and LTI filtering|White noise with two-sided density 2 W/Hz passes an ideal unit-gain low-pass with cutoff 3 Hz. Find output noise power in watts.|12|Output PSD is input PSD times squared gain. Integrate 2 over −3 to +3 Hz.|20-34 22-23 23-59 24-20
Entropy and source coding|A source has probabilities 1/2, 1/4, 1/8, 1/8. Find the mean length of an optimal binary prefix code in bits.|1.75|The probabilities are dyadic. Use lengths 1, 2, 3, 3. Their weighted mean equals the entropy.|20-32 21-61 22-29 23-65 24-34 25-54
Mutual information and channel capacity|A binary symmetric channel flips each bit with probability 1/2. Find capacity in bits per use.|0|The output is independent of the input. Equivalently C=1−H₂(0.5)=0.|21-33 22-61 25-15 25-60 26-55
#27
Vector operations, gradient, divergence, curl and Green’s theorem|In the plane let F=(−y,x). Find its counterclockwise circulation around the unit square.|2|Green’s theorem gives the integral of ∂Fy/∂x−∂Fx/∂y=2 over area one.|20-12 21-11 21-27 22-11 24-16
Surface and volume integrals, Gauss and Stokes theorems|For F=(x,y,z), find the outward flux through a cube of side 2.|24|Divergence is 3 throughout the cube. Gauss converts the flux to 3 times volume 8. Stokes relates boundary circulation to curl flux instead.|21-47 22-65 25-49
Maxwell equations, differential and integral forms|A circular loop encloses flux increasing at 4 Wb/s. Find the induced emf magnitude in volts.|4|Integrating curl E=−∂B/∂t over a fixed surface gives Faraday’s law. The magnitude is the flux rate for one turn.|22-24 25-50 25-65
Boundary conditions and wave equation|A boundary has free surface charge density 8 nC/m². The normal component of D in medium 1 is 3 nC/m² directed toward medium 2. Find D₂ₙ in nC/m² with that same normal.|11|Gauss’s law on a pillbox yields D₂ₙ−D₁ₙ=ρs, so D₂ₙ=8+3.|
Poynting vector and power flow|A uniform plane wave has 20 V/m RMS electric field and real wave impedance 100 Ω. Find average power density in W/m².|4|For orthogonal RMS fields, average power density is E²/η. Poynting direction is E cross H.|
#28
Plane waves, polarization, reflection and refraction|A wave in air strikes glass of refractive index 1.5 at 30° from normal. Find the sine of its refracted angle.|0.333|Snell’s law gives sin 30°/1.5=1/3. Use the angles measured from the normal.|20-55 21-25 21-35 22-30 23-53 23-60 24-39 26-24
Propagation, phase and group velocity, skin depth|Frequency in a good conductor quadruples while material properties remain fixed. Find new skin depth divided by old skin depth.|0.5|Skin depth is √(2/(ωμσ)), so four times the frequency gives half the penetration depth.|23-20 23-51 23-52 26-28
Transmission line equations and characteristic impedance|A lossless line has L′=250 nH/m and C′=100 pF/m. Find Z₀ in Ω.|50|For a lossless line Z₀=√(L′/C′)=√2500. The wave speed is the reciprocal square root of the product.|23-54
Impedance transformation, matching and Smith chart|A point on the Smith chart represents a purely real normalized impedance of 3. Find the signed reflection coefficient.|0.5|Normalize to Z₀. The chart coordinate is (z−1)/(z+1)=2/4. A matched load lies at the centre.|20-23 20-31 21-45 24-15 24-58 25-64 26-52
Scattering parameters (S-parameters)|With port 2 matched, the transmitted power is one quarter of incident power. Find the magnitude of S₂₁ using power-wave normalization.|0.5|The power ratio is the squared magnitude of the forward scattering parameter. Take its square root.|26-34
#29
Rectangular and parallel-plate waveguides|An air-filled rectangular guide has broad wall 3 cm. Find the TE₁₀ cutoff frequency in GHz using c=3×10⁸ m/s.|5|The cutoff half-wavelength spans the broad wall, so fc=c/(2a)=5 GHz.|21-64 22-52 26-33
Circular waveguides|Which mode has the lowest cutoff in an ideal hollow circular waveguide?|TE₁₁/TM₀₁/TE₀₁/TEM|TE₁₁ uses the smallest relevant nonzero derivative root, about 1.841. A simply connected hollow guide does not support TEM.|
Optical fibres and total internal reflection|An optical fibre has core index 1.50 and cladding index 1.44. Find its numerical aperture in air.|0.42|Use √(n₁²−n₂²)=√(2.25−2.0736). Total internal reflection confines the guided rays.|
Dipole and monopole antennas, radiation and gain|A quarter-wave monopole is mounted over an ideal conducting ground at 300 MHz. Find its ideal length in cm using c=3×10⁸ m/s.|25|The free-space wavelength is 1 m. A quarter-wave monopole is 0.25 m long and its image completes the equivalent dipole.|20-53 21-65 26-21
Linear antenna arrays|Four identical isotropic radiators with equal in-phase currents form a linear array. Find the unnormalized broadside array factor magnitude.|4|At broadside the path differences vanish. Four equal unit phasors add coherently.|
`
const units=[]
let parentTopic
for(const ln of outline.trim().split('\n')){
 if(!ln.trim())continue
 if(ln.startsWith('#')){parentTopic=+ln.slice(1);continue}
 const [name,stem,keystr,sol,refs]=ln.split('|'),t=parentTopic
 const list=refs?refs.split(' ').map(x=>'20'+x):[]
 let answers=keystr.split('/'),opts=answers.length===1?null:mix(answers,57*units.length+209)
 const q={t,stem,sol,m:1,id:'u-'+units.length,key:opts?letters[opts.indexOf(answers[0])]:keystr,type:opts?'MCQ':'NAT',opts}
 units.push({name,t,list,q,i:units.length})
}
const unitMap=new Map(units.flatMap(u=>u.list.map(id=>[id,u])))
const unitOf=q=>q.id.startsWith('u-')?units[+q.id.slice(2)]:unitMap.get(q.id)
const unitsFor=t=>units.filter(u=>u.t===t)

// Keep topic filters and the review screen aligned with the finer mapping.
for(const q of pyqs)q.t=unitMap.get(q.id).t
Object.assign(topics,{2:'Analytical and spatial aptitude',4:'Calculus, differential equations and complex analysis',11:'Laplace, z-transforms and digital filters',13:'Junctions and optoelectronic devices',14:'BJT, MOS and device scaling',16:'Op-amps and compensation',20:'Numbers, converters, memory and processors',22:'Stability, root locus and PID',25:'Digital communication and coding',26:'Random processes and information theory',27:'Vector analysis and Maxwell equations',29:'Antennas, waveguides and optical fibres'})
let syllabusFilter=-1,unitFilter='all'
const linkOut=(url,name)=>`<a href="${url}" rel="noopener" target="_blank">${name}</a>`
function unitRow(u){
 const codes=u.list.map(id=>byId(id)),last=done('q:'+u.q.id)
 return `<div class="unit"><div class="row between"><b>${u.name}</b><button class="smallbtn" onclick="start('q:${u.q.id}')">${last?'Retry':'Practice'}</button></div><div class="row wrap">${codes.length?`<button class="text" onclick="start('r:${u.i}')">${codes.length} related PYQ${codes.length===1?'':'s'}</button>`+codes.map(q=>`<button class="chipbtn" onclick="start('q:${q.id}')">${labelQ(q).replace('GATE ','')}</button>`).join(''):'<small>No matching PYQ in 2020–26</small>'}${last?`<button class="text" onclick="showResult(${db.history.indexOf(last)})">Review ${fmt(last.score)}/1</button>`:''}</div></div>`}
function topicBox(t,us=unitsFor(t)){
return `<div class="card cluster"><div class="row wrap between"><div><small>${subjects[sid(t)]}</small><h3>${topics[t]}</h3></div><div class="row wrap"><button class="text" onclick="jump(${t},'notes')">Notes</button><button class="text" onclick="jump(${t},'practice')">10 tests</button><button class="smallbtn" onclick="start('c:${t}')">Topic check · ${unitsFor(t).length} Q</button></div></div>${us.map(unitRow).join('')}</div>`}
function syllabus(){
return title('GATE 2027 syllabus','Explore the EC and General Aptitude syllabus by study area. The 125 study areas group related concepts. Each has one original practice question. The year and question buttons open related official questions.')+
`<div class="row wrap">${['EC','GA'].map(code=>linkOut('https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/'+code+'_GATE2027_Syllabus.pdf',code+' syllabus PDF')).join('')}${linkOut('https://gate2027.iitm.ac.in/download','Official archive')}</div>
<div class="filters">${select([[-1,'All subjects'],...subjects.map((s,i)=>[i,s])],syllabusFilter,'syllabusFilter=+this.value;filterUnits()')}${select([['all','All study areas'],['yes','With past questions'],['no','Without past questions']],unitFilter,'unitFilter=this.value;filterUnits()')}<input id="syfind" type="search" aria-label="Search syllabus" placeholder="Search e.g. MOSFET, CRC..." oninput="filterUnits()"></div>
<div id="unitList">${unitList('')}</div>`}
function filterUnits(){$('#unitList').innerHTML=unitList($('#syfind').value.toLowerCase().trim())}
function unitList(query){
 const hits=units.filter(u=>(syllabusFilter===-1||sid(u.t)===syllabusFilter)&&(unitFilter==='all'||(unitFilter==='yes')===Boolean(u.list.length))&&[u.name,subjects[sid(u.t)],u.q.stem,u.q.sol].join(' ').toLowerCase().includes(query))
 return `<p class="muted">${hits.length} study area${hits.length===1?'':'s'} · ${hits.reduce((n,u)=>n+u.list.length,0)} related PYQs · ${hits.filter(u=>!u.list.length).length} with original practice only</p>`+topics.map((_,t)=>{let us=hits.filter(u=>u.t===t);return us.length?topicBox(t,us):''}).join('')
}
function unitDetail(i){let u=units[i];return `<button class="text" onclick="go('syllabus')">All study areas</button>${title(u.name,'Select a practice question or attempt the matching past questions.')}${topicBox(u.t,[u])}`}
