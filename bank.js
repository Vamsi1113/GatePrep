const subjects=['General Aptitude','Engineering Mathematics','Network Theory','Signals & Systems','Electronic Devices','Analog Circuits','Digital Circuits','Control Systems','Communications','Electromagnetics']
const topics=["Verbal ability","Quantitative aptitude","Reasoning and spatial ability","Linear algebra","Calculus and differential equations","Probability and statistics","Circuit theorems and DC","Transients and AC circuits","Two-port and network functions","Signals and systems","Fourier analysis and sampling","Laplace and z-transforms","Semiconductor physics","Diodes and junctions","Transistor physics","Amplifiers and biasing","Op-amps and feedback","Wave shaping, filters and oscillators","Boolean logic and combinational circuits","Sequential circuits","Number systems, converters and memory","Feedback and time response","Stability and root locus","Frequency response and state space","Analog modulation and receivers","Digital communication","Noise and information theory","Vector fields and Maxwell equations","Waves and transmission lines","Antennas and waveguides"]
const vocab='abate:subside abrupt:sudden abundant:plentiful accurate:precise adept:skilled adverse:unfavourable affirm:confirm alleviate:ease ambiguous:unclear ample:sufficient apparent:evident arduous:difficult authentic:genuine avert:prevent barren:infertile benign:harmless bold:daring brief:short candid:frank cautious:careful cease:stop coherent:logical commence:begin compact:dense conceal:hide concise:succinct condemn:denounce conserve:preserve constant:steady constrain:restrict contaminate:pollute contradict:deny crucial:essential decline:decrease deceit:deception defer:postpone deliberate:intentional dense:thick diminish:reduce disclose:reveal distant:remote diverse:varied dubious:doubtful durable:lasting eager:keen elaborate:detailed elevate:raise elusive:evasive emerge:appear enormous:immense entire:whole equal:equivalent erroneous:incorrect evident:obvious expand:enlarge explicit:clear external:outer feasible:possible fragile:delicate frequent:common frugal:thrifty futile:useless genuine:real hostile:unfriendly humble:modest impartial:neutral impede:hinder imply:suggest inevitable:unavoidable infer:deduce initial:first intense:strong intricate:complex isolate:separate justify:defend latent:hidden lenient:tolerant lucid:clear mandatory:compulsory merge:combine meticulous:thorough minor:small mitigate:lessen novel:new obsolete:outdated omit:exclude opaque:nontransparent oppose:resist ordinary:usual partial:incomplete peculiar:strange persistent:tenacious plausible:believable prohibit:forbid prompt:immediate rare:uncommon rapid:fast rational:reasonable reluctant:unwilling rigid:inflexible robust:sturdy scarce:limited severe:harsh stable:steady subtle:faint sufficient:adequate tedious:boring temporary:transient timid:shy transparent:clear trivial:insignificant typical:representative unique:singular urgent:pressing vacant:empty vague:indefinite valid:sound vast:immense verify:check vital:essential wary:cautious'.split(' ').map(s=>s.split(':'))
function mix(list,seed){let a=list.slice();for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[a[j],a[i]]=[a[i],a[j]]}return a}
const fmt=x=>String(+x.toFixed(3)),letters='ABCD'
function make(t,j,v,m=1){
const a=v<10?(j===9&&t===18?v+3:v+2):2+(v-10+7*j+5*t)%24,b=3+(j*5+v*3+t)%11,c=a+b,d=a*b,h=a*a,pi=Math.PI,{sqrt,log2,log10,exp,cos,sin,atan}=Math
let seed=173*t+31*j+v*53+52, id='p-'+[t,j,v,m].join('-')
function choice(stem,yes,no,sol,multi=false){
let opts=mix([...yes,...no],seed),key=opts.map((x,i)=>yes.includes(x)?letters[i]:'').filter(Boolean).join(',')
return {id,t,m,stem,opts,key,type:multi?'MSQ':'MCQ',sol}}
if(!t){
let i=(v<10?v*10+j:(v-10)*4+(j-v*4%10+10)%10)%vocab.length,[word,meaning]=vocab[i]
let pos=v>=10?(j-((v-10)*4)%10+10)%10:j%4
let object=['reports','proposals','circuits','receivers','instruments','tests','drawings','sensors','measurements','diagrams','components','algorithms','submissions','models','filters','projects','designs','records','messages','samples','estimates','statements','equations','calculations'][(v+14+(v<10?j*5:0))%24]
let mode=(v+j*3)%6
if(pos===1){
let [stem,word,bad,why]=[
['Each of the '+object+' ___ a unique identifier.','has',['have','having','are having'],'The subject is “each”, which is singular. The plural noun inside the prepositional phrase does not determine agreement.'],
['The number of '+object+' ___ increased since January.','has',['have','are','were'],'The head noun “number” is singular. A present perfect construction needs has plus the past participle.'],
['Neither of the two '+object+' ___ ready for delivery.','is',['being','have','be'],'In formal agreement, “neither” takes a singular finite verb. Ready is an adjective and needs a linking verb.'],
['The new '+object+', as well as the prototype, ___ being examined.','are',['is','has','was'],'The subject before the parenthetical phrase is plural. The extra phrase does not change the subject.'],
['A set of '+object+' ___ missing from the inventory.','is',['are','have','being'],'The head of the subject is the singular noun “set”. Choose the singular linking verb.'],
['Several of the '+object+' ___ to be revised.','need',['needs','has','is'],'“Several” refers to more than one item. The plural form of the present tense is need.']
][mode];return choice('Complete the sentence in formal English. “'+stem+'”',[word],bad,why)}
if(pos===2){
let [stem,word,bad,why]=[
['___ the '+object+' were expensive, the team considered them worth the cost.','Although',['Because','Unless','Therefore'],'The second clause goes against the expectation set by the high cost. Although introduces a concession.'],
['The team wants to know ___ the '+object+' can be delivered on time or not.','whether',['that','unless','whereas'],'The alternatives “on time” and “or not” form an indirect yes-or-no question. Whether introduces that question.'],
['The '+object+' must be inspected ___ shipment to catch defects before dispatch.','before',['despite','until after','since'],'The purpose requires inspection to occur earlier than shipment. Before expresses that ordering.'],
['The team reviewed not only the '+object+' ___ the related drawings.','but also',['and yet','or else','so that'],'Not only is paired with but also. Both parts introduce noun phrases governed by reviewed.'],
['The '+object+' were rejected ___ a lack of supporting evidence.','because of',['although','because','even though'],'A lack of evidence is a noun phrase. Because of can precede a noun phrase, whereas because introduces a clause.'],
['The team will accept the '+object+' only ___ all requirements are met.','if',['despite','whereas','until after which'],'Only if introduces a necessary condition. The requirements must be met for acceptance to be possible.']
][(mode+2)%6];return choice('Choose the best completion. “'+stem+'”',[word],bad,why)}
if(pos===3){
let [stem,truth,others,why]=[
['Every item that fails inspection is labelled. One item has no label.','That item did not fail inspection.',['All items passed inspection.','Every labelled item failed inspection.','That item failed inspection.'],'Failure implies a label. The contrapositive is that an unlabelled item did not fail. The converse need not hold.'],
['Only approved items can be shipped. One item has been shipped.','At least one item was approved.',['Every approved item was shipped.','Some items were rejected.','Nothing was approved.'],'Approval is necessary for shipping. A shipped item is therefore an example of an approved item.'],
['No defective item is accepted. Some inspected items are accepted.','Some inspected items are free of defects.',['All inspected items are accepted.','No item was inspected.','Every inspected item has a defect.'],'Take an item that was both inspected and accepted. Acceptance rules out a defect, so this item establishes the conclusion.'],
['If the shipment is delayed, a notice is sent. A notice was sent.','The delay cannot be inferred from the notice alone.',['The shipment was definitely delayed.','The shipment was certainly on time.','No notice was sent.'],'A delay is sufficient for a notice. Other reasons for a notice have not been excluded. Inferring a delay would affirm the consequent.'],
['All inspected items are coded. All coded items are logged. One item was inspected.','At least one item was logged.',['All logged items were inspected.','Nothing was coded.','Only inspected items can be logged.'],'Follow the implication from inspected to coded to logged. The existence of one inspected item guarantees a logged item.'],
['Exactly one item is damaged. Every damaged item is returned.','At least one item is returned.',['Exactly one item is returned.','All items are damaged.','No item is returned.'],'The damaged item must be returned. The rules allow undamaged items to be returned for other reasons as well.']
][(v+3)%6];return choice('A batch contains '+a+' '+object+'. '+stem+' Which conclusion follows?',[truth],others,why)}
let wrong=mix(['violent','circular','hollow','fluent','colourful','damp','silent','financial','historic','musical','portable','edible','tidal','rectangular','elastic','horizontal','loyal','monetary','wooden','seasonal','dormant','humid','metallic','portable','floral','coastal'].filter((x,k,ar)=>ar.indexOf(x)==k),seed).slice(0,3)
return choice('Which word is closest in meaning to “'+word+'”?',[meaning],wrong,'“'+word+'” means “'+meaning+'” in the sense tested here. Substitute the words in the same grammatical position to check the meaning.')}
if(j===9 && [3,6,9,11,14,16,18,19,21,22,25,28].includes(t)){
let [q,x,y,z,w,why]=({
3:['A 2 × 2 matrix has eigenvalues '+a+' and −'+b+'.','Trace = '+(a-b),'Determinant = −'+d,'Trace = '+c,'Determinant = '+d,'Trace adds eigenvalues. Determinant multiplies them.'],
6:['Two '+a+' Ω resistors are in parallel across '+b+' V.','Equivalent resistance = '+a/2+' Ω','Each branch has '+b+' V','Total current = '+b+'/'+a+' A','Branch voltage = '+b/2+' V','Parallel elements share voltage. Equal branches split total current equally.'],
9:['Consider y(t) = '+a+' x(t − '+b+').','Linear','Time invariant','Memoryless','Noncausal','A scaled fixed delay obeys superposition and commutes with shifts. It uses past samples.'],
11:['A causal signal is exp(−'+a+'t)u(t).','ROC includes the imaginary axis','Pole at −'+a,'Pole at +'+a,'ROC is to the left of the pole','The transform is 1/(s+a). A right-sided exponential converges to the right of its pole.'],
14:['An ideal long-channel enhancement NMOS has VGS = '+c+' V, VT = '+b+' V and VDS = '+(a+1)+' V.','Device is on','Saturation region','Cutoff region','Triode region','Overdrive is '+a+' V. The drain voltage exceeds this positive overdrive.'],
16:['An ideal op-amp operates in linear negative feedback with non-inverting gain '+a+'.','Zero differential input voltage','Zero input current','Infinite closed-loop gain','Output always at a supply rail','Infinite open-loop gain allows finite output at vanishing differential voltage. Input impedance is infinite.'],
18:['For an XOR of '+(a+1)+' inputs, select the input patterns that give 1.','Exactly 1 high','Exactly 3 high','Exactly 2 high','All low','XOR implements odd parity.'],
19:['A binary counter uses '+a+' flip-flops and visits every state in sequence.','Modulus = 2^'+a,'LSB toggles each count','Modulus = '+a,'MSB toggles each count','There are two choices per bit. Adding one always flips bit zero.'],
21:['For unity negative feedback with forward path '+a+'/s, consider unit reference inputs.','Zero step error','Ramp error = 1/'+a,'Unstable closed loop','Zero ramp error','Closed-loop pole is −'+a+'. One integrator gives zero step error and velocity constant '+a+'.'],
22:['The characteristic polynomial is (s + '+a+')(s + '+b+').','Both roots lie in the left half-plane','Asymptotically stable','One root at zero','An imaginary-axis pair','The factors give strictly negative real roots, including when the roots coincide.'],
25:['Uncoded '+(2**a)+'-PSK uses equally likely symbols.','Bits per symbol = '+a,'Constant symbol magnitude','Symbols have varying radii','Bits per symbol = '+(2**a),'PSK places all symbols on a circle. Binary labels need log₂ M bits.'],
28:['A lossless '+(a*5)+' Ω line is terminated in '+(a*5)+' Ω.','VSWR = 1','Reflection coefficient = 0','All incident power is reflected','Input impedance varies with line length','A matched termination creates no backward wave.']
})[t];return choice(q+' Select all correct statements.',[x,y],[z,w],why,true)}
let rows
switch(t){
case 1:rows=[
['A price of ₹'+(100*b)+' rises by '+a+'% and then falls by the same percentage. Find the net loss in rupees.',b*h/100,'Multiply by (1+r)(1−r) = 1−r², where r is the fractional change.'],
['A and B finish a job alone in '+a+' and '+b+' days. Days needed together?',d/c,'Daily rates add to 1/A + 1/B. Take the reciprocal.'],
['The average of '+a+' readings is '+b+'. A new reading of '+c+' is added. Find the new average.',(d+c)/(a+1),'Add the new value to the old total and divide by the new count.'],
['A train '+(a*20)+' m long crosses a pole in '+b+' s. Speed in km/h?',72*a/b,'Divide length by time for m/s, then multiply by 3.6.'],
['Split ₹'+(c*10)+' in the ratio '+a+' to '+b+'. Find the first share.',10*a,'Divide by the sum of the parts and multiply by the first part.'],
['Equal distances are covered at '+a+' and '+b+' km/h. Average speed in km/h?',2*d/c,'Divide twice the distance by the sum of travel times. This gives 2uv/(u+v).'],
['A shop sells a unit for ₹'+(100+a)*b+' at '+a+'% profit on cost. Find cost in ₹.',100*b,'Selling price equals cost times (1 + profit fraction).'],
['How many different pairs can be chosen from '+a+' students?',a*(a-1)/2,'There are n(n−1) ordered pairs. Divide by two to remove order.'],
['A rectangle has perimeter '+(2*c)+' cm and one side '+a+' cm. Area in cm²?',d,'Subtract the given side from half the perimeter to get the other side, then multiply.'],
['₹'+(100*a)+' earns '+b+'% annual compound interest. Interest after 2 years in ₹?',100*a*((1+b/100)**2-1),'Apply the growth factor twice and subtract principal.']];break
case 2:rows=[
['A cube painted on all faces is divided into '+a+'³ equal cubes. How many have exactly two painted faces?',12*(a-2),'Only non-corner edge cubes qualify. Count n−2 on each of 12 edges.'],
['Find the next term if the second difference is constant. '+[a,a+3,a+8,a+15].join(', ')+', …',a+24,'Differences are 3, 5 and 7. Add 9 next.'],
['A person walks '+a+' km east, '+b+' km north and '+(a+3)+' km west. Distance from start in km?',sqrt(9+b*b),'Net movement is 3 km west and the stated northward distance. Use Pythagoras.'],
['A clock gains '+a+' min per real hour. How many minutes does it gain in '+b+' real hours?',d,'Multiply the fixed gain per hour by elapsed hours.'],
['A runner is ranked '+a+' from the front and '+b+' from the back. How many runners?',c-1,'Add ranks and count the runner only once.'],
['Meeting '+a+' people, each pair shakes hands exactly once. How many handshakes?',a*(a-1)/2,'Each person meets n−1 others. Divide by 2 because each handshake has two participants.'],
['A queue has '+a+' people ahead of X and twice as many behind. How many including X?',3*a+1,'Add the two groups and the person at the centre of the count.'],
['How many unit squares touch the boundary of an '+a+' × '+a+' square grid along an edge?',4*a-4,'Subtract the (n−2)² interior squares from n².'],
['A code assigns A=1 through Z=26. What is the sum for '+String.fromCharCode(64+a,64+b,65+a)+'?',2*a+b+1,'Convert each letter to its position, then add.'],
['How many diagonals does a convex '+(a+2)+'-gon have?',(a+2)*(a-1)/2,'Each vertex connects to n−3 non-neighbours. Divide by two.']];break
case 3:rows=[
['Find det [['+a+', 2], [3, '+b+']].',d-6,'Subtract the off-diagonal product from the main diagonal product.'],
['The matrix [['+a+', 1],[1, '+a+']] has what largest eigenvalue?',a+1,'The eigenvectors (1, ±1) give eigenvalues a ± 1.'],
['If det A = '+a+' for a 3 × 3 matrix, find det('+b+'A).',a*b**3,'Each of the three rows contributes a scale factor.'],
['An invertible matrix has determinant '+a+'. Find det(A⁻¹).',1/a,'The determinant of AA⁻¹ is one.'],
['Find x for x + y = '+c+' and 2x − y = '+(2*a-b)+'.',a,'Add both equations to eliminate y, then divide by 3.'],
['A '+a+' × '+c+' matrix has full row rank. Find its nullity.',b,'Rank plus nullity equals the number of columns.'],
['Find the dot product of ('+a+', 2, −1) and ('+b+', −1, 3).',d-5,'Multiply matching components and sum, giving ab − 2 − 3.'],
['Find trace(A²) if the only two eigenvalues of A are '+a+' and '+b+'.',h+b*b,'The squared matrix has squared eigenvalues. Sum them.'],
['If A = [['+a+',1],[0,'+b+']], find the (1,2) entry of A⁻¹.',-1/d,'Use the adjugate divided by determinant. The upper off-diagonal entry changes sign.']];break
case 4:rows=[
['Evaluate the integral of x^'+a+' from 0 to 1.',1/(a+1),'Increase the exponent by one, divide by the new exponent and apply the limits.'],
['Find dy/dx at x = '+a+' for y = x³ − '+b+'x.',3*h-b,'Differentiate to get 3x² − b before substituting.'],
['If y′ + '+a+'y = 0 and y(0) = '+b+', find y(1/'+a+').',b/Math.E,'Separation gives y(t) = y(0) exp(−at). The exponent here is −1.'],
['Find the residue of (z + '+b+')/(z − '+a+') at its pole.',c,'Cancel the simple pole and evaluate the remaining numerator there.'],
['Evaluate lim as x → 0 of sin('+a+'x)/sin('+b+'x).',a/b,'Use sin u ≈ u in the small-angle limit.'],
['Find the minimum value of x² − '+2*a+'x + '+b+'.',b-h,'Complete the square to get (x−a)² + b−a².'],
['Find the magnitude of '+a+' + j'+b+'.',sqrt(h+b*b),'Take the square root of the sum of squared components.'],
['Find ∂²f/∂x∂y for f = x²y³ at ('+a+', '+b+').',6*a*b*b,'The two derivatives give 6xy².'],
['Evaluate the integral of exp(−'+a+'x) from 0 to infinity.',1/a,'The antiderivative is −exp(−ax)/a. Only the lower limit contributes.'],
['Find the area under y = '+a+'x from 0 to '+b+'.',a*b*b/2,'The graph forms a triangle of base b and height ab.']];break
case 5:rows=[
['X is uniform on ['+a+', '+c+']. Find E[X].',a+b/2,'The mean of a uniform interval is its midpoint.'],
['X is uniform on [0, '+a+']. Find Var(X).',h/12,'Subtract the square of the mean from the second moment, giving width²/12.'],
['Roll a fair '+a+'-sided die twice. Probability of identical outcomes?',1/a,'Once the first value is fixed, exactly one second outcome matches.'],
['A Poisson count has mean '+a+'. Find P(1)/P(0).',a,'The common exponential cancels from λ exp(−λ) divided by exp(−λ).'],
['X has variance '+b+'. Find Var('+a+'X + 1).',h*b,'Translation leaves variance unchanged. Scaling multiplies it by the square of the factor.'],
['A bag has '+a+' red and '+b+' blue balls. Probability of two reds without replacement?',a*(a-1)/c/(c-1),'Multiply the first red probability by the remaining red fraction after one red draw.'],
['For '+a+' independent fair coin tosses, find the expected number of heads.',a/2,'Sum n indicator expectations of 1/2 each.'],
['For '+a+' independent trials with success probability 0.2, find the variance of the success count.',a*.16,'Binomial variance is np(1−p).'],
['X has exponential density with rate '+a+' per second. Mean waiting time in seconds?',1/a,'The exponential mean is the reciprocal of its rate.'],
['Independent X and Y have variances '+a+' and '+b+'. Find Var(X − Y).',c,'Covariance vanishes. Both coefficients contribute their squares.']];break
case 6:rows=[
['Find the equivalent resistance of @a Ω and @b Ω in parallel (Ω).',d/c,'Add conductances, then invert the sum.'],
['A @a V source has @b Ω internal resistance. Maximum power delivered to a variable resistor (W)?',h/(4*b),'Match the load to internal resistance. The load sees half the source voltage, so P = V²/(4R).'],
['A @c V supply feeds @a Ω and @b Ω in series. Voltage across @a Ω (V)?',a,'The divider fraction is the first resistance divided by the total.'],
['A Norton equivalent has @a A in parallel with @b Ω. Find the open-circuit voltage magnitude (V).',d,'All source current flows through the parallel resistance at open circuit. Use IR.'],
['A node is fed by @a A and @b A. A 1 A branch leaves it. What current in A leaves via the only other branch?',c-1,'Apply KCL. Outgoing current equals the total incoming current.'],
['A balanced bridge has R1/R2 = R3/R4, with R1 = @a Ω, R2 = @b Ω, R3 = @d Ω. R4 in Ω?',b*b,'Cross multiply to obtain R4 = R2R3/R1.'],
['A symmetric delta has @a Ω per side. Find one equivalent star arm (Ω).',a/3,'Each arm equals the adjacent product divided by the sum of all three delta resistances.'],
['A @a V source drives a @b Ω series resistor and two parallel @b Ω resistors. Source current (A)?',a/(1.5*b),'The parallel pair gives R/2. The series total is 3R/2.'],
['A linear two-terminal circuit supplies @a A into a short and has @d V open circuit. Thevenin resistance (Ω)?',b,'Divide open-circuit voltage by short-circuit current.']];break
case 7:rows=[
['A @a kΩ resistor charges @b µF from DC. Time constant (ms)?',d,'RC is in milliseconds when R is in kΩ and C in µF.'],
['A @a mH inductor discharges through @b Ω. Time constant in ms?',a/b,'The natural current is proportional to exp(−Rt/L), so τ = L/R.'],
['An initially uncharged capacitor charges towards @a V. Voltage after one time constant (V)?',a*(1-exp(-1)),'The fraction reached at t = RC is 1−exp(−1).'],
['A series circuit has R = @a Ω and net reactance @b Ω. Magnitude of Z (Ω)?',sqrt(h+b*b),'R and X are perpendicular components of complex impedance.'],
['A @a µF capacitor is charged to @b V. Energy in µJ?',a*b*b/2,'Integrating v dq gives energy CV²/2.'],
['An inductor of @a mH carries @b A. Energy in mJ?',a*b*b/2,'Integrating Li di gives LI²/2.'],
['A series LC has L = @a mH and C = @b µF. Resonance frequency (kHz)?',sqrt(1000/d)/(2*pi),'Set inductive and capacitive reactances equal. Use 1/(2π√LC) and convert Hz to kHz.'],
['A series RL circuit has R = @a Ω and XL = @b Ω. Power factor?',a/sqrt(h+b*b),'The phase cosine is the ratio R/|Z|.'],
['A sinusoidal voltage of peak @a V drives @b Ω. Average power (W)?',h/(2*b),'The RMS voltage is peak divided by √2. Divide its square by R.'],
['A capacitor of @a µF is driven at @b krad/s. Reactance magnitude (Ω)?',1000/d,'Use 1/(ωC) with ω in rad/s and C in F.']];break
case 8:rows=[
['Z₁₁ = @a Ω, Z₁₂ = @b Ω, I₁ = 2 A and I₂ = 1 A. Find V₁ (V).',2*a+b,'The first row of V = ZI gives Z₁₁I₁ + Z₁₂I₂.'],
['A reciprocal two-port has Z₁₂ = @a Ω. Z₂₁ in Ω?',a,'Reciprocity makes the impedance matrix symmetric.'],
['A symmetric T network has @a Ω in each series arm and @b Ω in the shunt. Find Z₁₁ (Ω).',c,'Open port 2. No current flows through the far series arm, leaving two resistors in series.'],
['For H(s) = @a/(s + @b), find DC gain.',a/b,'Evaluate H at s = 0.'],
['A first-order low-pass has H(s) = @a/(s + @a). Find its 3 dB angular frequency (rad/s).',a,'At the corner frequency the magnitude is 1/√2 of DC gain. The pole magnitude sets this frequency.'],
['Two series elements @a Ω and @b Ω are cascaded as two-ports. ABCD parameter B (Ω)?',c,'Multiply the series matrices [1 Z, 0 1]. Their B entries add.'],
['A pi network has a bridging @a Ω resistor. Find Y₁₂ (S).',-1/a,'With port 1 shorted, current entering it is −V₂/R.'],
['A reciprocal chain matrix has A=@a, D=@b and B=2 Ω. Find C in S.',(d-1)/2,'Reciprocity gives AD−BC = 1, hence C = (AD−1)/B.'],
['A series RLC band-pass has R=@a Ω, L=@b mH. Find 3 dB bandwidth in krad/s.',a/b,'For a series resonator Δω = R/L. Millihenries convert the result to krad/s.'],
['A two-port has Z₁₁=@c, Z₁₂=Z₂₁=@a, Z₂₂=@b in Ω. Input impedance with port 2 shorted (Ω)?',c-h/b,'Set V₂ = 0 to eliminate I₂. The result is Z₁₁ − Z₁₂Z₂₁/Z₂₂.']];break
case 9:rows=[
['A rectangular pulse has amplitude @a and duration @b s. Energy?',h*b,'Integrate squared magnitude over the nonzero duration.'],
['Average power of @a cos(@b t)?',h/2,'The time average of cos² is 1/2.'],
['Two finite nonzero sequences have lengths @a and @b. Length of their full linear convolution?',c-1,'The final index is (N−1)+(M−1) when indexing from zero. Add one for length.'],
['A system has impulse response @a exp(−@b t)u(t). Final value of unit step response?',a/b,'Integrate the decaying impulse response from zero to infinity.'],
['A signal has energy @a. Find the energy of x(@b t).',a/b,'Substitute u = bt in the energy integral. The time differential scales by 1/b.'],
['Evaluate ∫ t² δ(t−@a) dt over the real line.',h,'The impulse samples the integrand at its location.'],
['A causal moving sum adds the latest @a samples, including the present one. Steady output for a constant @b input?',d,'Each of the taps contributes the same constant.'],
['For x[n]=u[n]−u[n−@a] with u[0]=1, find the sum of x[n] over all n.',a,'The sequence is one from n=0 through n=a−1.'],
['Find the fundamental period (samples) of cos(2πn/@a).',a,'The smallest positive shift producing a full cycle is the denominator of the reduced normalized frequency.']];break
case 10:rows=[
['A real low-pass signal has bandwidth @a kHz. Nyquist rate (ksamples/s)?',2*a,'The baseband Nyquist rate is twice the highest frequency.'],
['A @c kHz sinusoid is sampled at @d kHz. Lowest nonnegative alias in kHz?',Math.abs(c-d*Math.round(c/d)),'Subtract the nearest integer multiple of the sampling frequency and take the magnitude.'],
['A pulse train has height @a, width 1 ms and period @b ms. Fourier series DC coefficient?',a/b,'Average over a period by multiplying the height by duty cycle.'],
['An @a-point DFT is computed at @d Hz sampling rate. Bin spacing (Hz)?',b,'The bins partition one sampling frequency into N equal intervals.'],
['A real cosine of amplitude @a is represented by complex exponentials. Magnitude of the positive-frequency coefficient?',a/2,'Euler expansion divides cosine amplitude equally between two frequencies.'],
['An ideal low-pass passes |f| ≤ @a Hz with unit gain. Impulse response at t=0?',2*a,'At t=0 the inverse Fourier integral is the area under H(f).'],
['A signal bandlimited to @a Hz is compressed to x(@b t). New bandwidth (Hz)?',d,'Time compression by b expands the frequency axis by b.'],
['An @a-point unnormalised DFT has every time sample equal to @b. Magnitude at k=0?',d,'All exponential weights equal one at the DC bin.'],
['A rectangular pulse has width @a ms. First positive spectral null (Hz)?',1000/a,'The sinc transform has its first zero at reciprocal pulse width.'],
['Sampling frequency is @d Hz. What is the Nyquist frequency (Hz)?',d/2,'The unaliased baseband extends to half the sampling rate.']];break
case 11:rows=[
['For x(t)=exp(−@a t)u(t), find X(s) at s=@b.',1/c,'The unilateral Laplace integral gives 1/(s+a).'],
['Find the inverse Laplace transform of @a/(s+@b) at t=0⁺, assuming causality.',a,'The inverse is a exp(−bt)u(t). The exponential starts at one.'],
['A causal x[n]=(1/@a)^n u[n]. Find X(1).',a/(a-1),'Evaluate the geometric sum 1/(1−r) at r=1/a.'],
['A causal system has H(z)=1/(1−z⁻¹/@a). Find the pole radius.',1/a,'Multiply by z in numerator and denominator. The denominator vanishes at z=1/a.'],
['Find the Laplace transform of t exp(−@a t)u(t) at s=0.',1/h,'Differentiate 1/(s+a) with respect to s and reverse the sign.'],
['For X(s)=@a/[s(s+@b)], find the final value of causal x(t).',a/b,'All poles of sX(s) are strictly stable. Take its limit at zero.'],
['A causal sequence has X(z)=@a+@b z⁻¹. Find x[1].',b,'Match powers of z⁻¹. The coefficient of z⁻¹ is sample 1.'],
['Find the z-transform of δ[n−@a] at z=1/2.',2**a,'A shifted impulse transforms to z raised to the negative delay.'],
['A causal y[n]=x[n]+y[n−1]/@a starts at rest. Its unit impulse response at n=2?',1/h,'The initial impulse gives one. Multiply by the feedback coefficient twice.']];break
case 12:rows=[
['A semiconductor has n=@a × 10¹⁵ cm⁻³ and intrinsic concentration 10¹⁰ cm⁻³ at equilibrium. Find p in units of 10⁵ cm⁻³.',1/a,'Use np = nᵢ². Divide intrinsic concentration squared by electron concentration.'],
['Mobility is @a × 100 cm²/(V s) and field is @b V/cm. Find drift speed in cm/s in the low-field regime.',100*d,'Multiply mobility by field. The carrier sign affects direction only.'],
['Electron mobility is @a × 100 cm²/(V s). At thermal voltage 25 mV, find diffusion coefficient (cm²/s).',2.5*a,'Einstein relation D = μVₜ uses volts.'],
['A bar has resistivity @a Ω cm, length @b cm and area 2 cm². Resistance (Ω)?',d/2,'R = ρL/A for a uniform cross-section.'],
['A nondegenerate semiconductor has n/nᵢ = @a. Find EF−Ei in meV at thermal voltage 26 mV.',26*Math.log(a),'Invert the Boltzmann exponential. The offset in meV is 26 ln(n/nᵢ).'],
['Excess carriers decay with a lifetime of @a µs. Percentage left at @b µs?',100*exp(-b/a),'Solve first-order recombination to obtain 100 exp(−t/τ).'],
['D = @a cm²/s, lifetime = @b µs. Diffusion length (µm)?',10*sqrt(d),'Take √(Dτ), with τ in seconds. Multiply centimetres by 10⁴.'],
['For n = @a × 10¹⁶ cm⁻³ and μₙ = 1000 cm²/(V s), find electron conductivity (S/cm). Use q=1.6×10⁻¹⁹ C.',1.6*a,'Use σₙ = qnμₙ in consistent centimetre units.'],
['A photon has energy @a eV. Wavelength in nm? Use hc = 1240 eV nm.',1240/a,'Photon energy is hc/λ. Solve for wavelength.'],
['A material has conductivity @a S/m in a field of @b V/m. Current density (A/m²)?',d,'Use the local form of Ohm’s law J = σE.']];break
case 13:rows=[
['A @a V supply drives a 0.7 V forward diode through @b kΩ. Current (mA)?',(a-.7)/b,'Subtract the forward drop and divide the remaining voltage by series resistance.'],
['An ideality-one diode carries @a mA at thermal voltage 26 mV. Small-signal resistance (Ω), ignoring saturation current?',26/a,'The incremental slope is I/Vₜ. Its reciprocal is Vₜ/I.'],
['An ideal half-wave rectifier receives a sinusoid of peak @a V. Average output (V)?',a/pi,'Only the positive half contributes. Integrate sine over 0 to π and divide by 2π.'],
['An ideal full-wave rectifier receives a @a V peak sinusoid. Average output (V)?',2*a/pi,'Both halves contribute equally, doubling the half-wave average.'],
['A @a V Zener regulates an unloaded output from @c V through 1 kΩ. Dissipation (mW)?',d,'The series resistor carries the voltage difference in mA. Multiply this by Zener voltage.'],
['A reverse-biased abrupt junction has total barrier potential multiplied by @a. Find the new-to-old width ratio.',sqrt(a),'The depletion approximation gives width proportional to the square root of total potential.'],
['An abrupt junction width grows by a factor @a. Its original capacitance was @b pF. New capacitance (pF)?',b/a,'At fixed area, depletion capacitance εA/W varies inversely with width.'],
['An ideality-one forward diode current increases by a factor @a. Voltage increase (mV) at Vₜ=25 mV? Use the exponential approximation.',25*Math.log(a),'Taking the natural log of the current ratio gives ΔV/Vₜ.'],
['A bridge has two conducting 0.7 V drops per path. For input peak @a V, find peak output (V).',a-1.4,'Subtract both forward drops from peak input.'],
['An ideal full-wave rectifier has an input at @a × 50 Hz. Ripple fundamental (Hz)?',100*a,'Rectification makes the output repeat every half cycle.']];break
case 14:rows=[
['A BJT has β=@a × 10 and base current @b µA. Active-region collector current in µA?',10*d,'β is the ratio of collector current to base current.'],
['An active BJT has β=@a × 10. Find α.',10*a/(10*a+1),'Since IE = IC + IB, the common-base gain is β/(β+1).'],
['An active BJT carries @a mA collector current at Vₜ=25 mV. Find gm (mS).',40*a,'Differentiate the exponential collector current to obtain IC/Vₜ.'],
['An NMOS has ID = K(VGS−VT)² with K=@a mA/V², overdrive @b V. Find ID in mA.',a*b*b,'Square the overdrive, then multiply by the specified coefficient.'],
['A square-law MOSFET carries @a mA at overdrive @b V. Find gm (mS).',2*a/b,'Differentiation gives gm = 2ID/Vov.'],
['Early voltage is @a × 10 V and IC=@b mA. Approximate BJT output resistance in kΩ.',10*a/b,'Use ro ≈ VA/IC. Dividing volts by mA gives kΩ.'],
['An NMOS has VGS=@c V and VT=@a V. Minimum VDS (V) for long-channel saturation?',b,'Pinch-off begins when VDS equals the overdrive VGS−VT.'],
['A MOSFET has λ=0.01 V⁻¹ and ID=@a mA. Approximate ro (kΩ)?',100/a,'The small-signal output conductance is λID. Invert it.'],
['For β=@a × 10 and gm=@b mS, find BJT rπ in kΩ.',10*a/b,'The hybrid-pi resistance is β/gm.']];break
case 15:rows=[
['A common-source stage has gm=@a mS and RD=@b kΩ. Neglect ro. Signed voltage gain?',-d,'Increasing gate voltage increases the drain drop, hence gain −gmRD.'],
['A common-emitter stage has gm=@a mS and equal collector and load resistors of @b kΩ. Ignore ro and degeneration. Gain magnitude?',d/2,'Use gm times the parallel collector load, here R/2.'],
['An emitter follower has gm=@a mS and RE=@b kΩ. Neglect base current and ro. Voltage gain?',d/(1+d),'Apply KCL to obtain gmRE/(1+gmRE).'],
['Two unloaded amplifier stages have gains @a and @b. Total gain in dB?',20*log10(d),'Multiply voltage ratios, then use 20 log₁₀ of the product.'],
['An amplifier with open-circuit gain @a has output resistance @b kΩ and load @b kΩ. Loaded gain?',a/2,'Equal output and load resistances halve the open-circuit voltage.'],
['A matched BJT differential pair has tail current @a mA. Each collector current at balance (mA)? Ignore base current.',a/2,'The symmetric pair splits the tail current equally.'],
['A differential amplifier has gain @a × 100 and common-mode gain 0.1. CMRR in dB?',20*log10(a*1000),'Take 20 log₁₀ of differential gain divided by common-mode gain.'],
['A class A stage draws @a W DC and delivers @b% of it to a load. Load power in mW?',10*d,'Multiply input power by fractional efficiency and convert W to mW.'],
['A common-gate amplifier has gm=@a mS. Neglect ro and body effect. Input resistance in Ω?',1000/a,'Looking into the source gives 1/gm. Convert mS to S.'],
['A BJT biased at base voltage @a V has emitter resistance @b kΩ and VBE=0.7 V. Emitter current (mA)?',(a-.7)/b,'Emitter voltage is base voltage less VBE. Apply Ohm’s law.']];break
case 16:rows=[
['An ideal inverting stage has input resistor @a kΩ and feedback resistor @b kΩ. Signed voltage gain?',-b/a,'Virtual ground makes the input and feedback currents equal. Gain is −Rf/Rin.'],
['An ideal non-inverting stage has Rf=@a kΩ and Rg=@b kΩ to ground. Gain?',1+a/b,'Equate the feedback divider voltage to the input, giving 1+Rf/Rg.'],
['An ideal inverting summer has equal input and feedback resistors. Inputs @a and @b mV. Output (mV)?',-c,'KCL at the virtual ground gives the negative sum.'],
['An ideal inverting integrator with RC=@a ms starts at zero. A 1 V input lasts @b ms. Final output (V)?',-b/a,'Output change is minus the input area divided by RC.'],
['Open-loop gain = @a × 100. Negative feedback factor = 0.1. Closed-loop gain?',100*a/(1+10*a),'Divide A by 1+Aβ.'],
['An op-amp has gain-bandwidth product @a MHz. Approximate bandwidth in kHz at noise gain @b for one dominant pole.',1000*a/b,'Gain times bandwidth is constant in the dominant-pole region.'],
['Output changes by @a V in @b µs at the slew limit. Slew rate in V/µs?',a/b,'Slew rate is the largest output slope.'],
['A transimpedance stage converts @a µA into an output with feedback resistor @b kΩ. Magnitude in mV?',d,'The input current passes through the feedback resistor, so |Vo|=IRf.'],
['A follower buffers a @a mV signal from a @b kΩ source. Ideal output (mV)?',a,'No current enters the input, so the source resistance has no drop. Unity feedback reproduces the input.']];break
case 17:rows=[
['An RC low-pass has R=@a kΩ and C=@b nF. Cutoff in kHz?',1000/(2*pi*d),'At cutoff ωRC = 1. Convert from rad/s to Hz and then kHz.'],
['An RC high-pass has ωRC=@a. Find magnitude gain.',a/sqrt(1+h),'Take the magnitude of jωRC/(1+jωRC).'],
['An RC low-pass has ωRC=@a. Find magnitude gain.',1/sqrt(1+h),'Take the magnitude of 1/(1+jωRC).'],
['An RC low-pass has ωRC=@a. Phase lag magnitude (degrees)?',atan(a)*180/pi,'The pole contributes arctan(ωRC) lag. Convert radians to degrees.'],
['A Wien bridge uses equal R and equal C with RC=@a µs. Oscillation frequency (kHz)?',1000/(2*pi*a),'At zero bridge phase f = 1/(2πRC).'],
['An oscillator feedback network attenuates voltage by @a. Required amplifier gain magnitude for sustained oscillations?',a,'The loop magnitude must be unity with a full-cycle phase shift.'],
['A Schmitt trigger switches at +@a V and −@b V. Hysteresis width (V)?',c,'Subtract the lower threshold from the upper one.'],
['A square wave swings between ±@a V. Its positive duty cycle is 25%. Average voltage?',-a/2,'Weight the two levels by 0.25 and 0.75.'],
['A one-pole stage has time constant @a µs. Find 10–90% rise time in µs.',a*Math.log(9),'Solve 1−exp(−t/τ) at both levels. Their time difference is τ ln 9.'],
['An ideal inverting differentiator sees a ramp of @a V/ms and RC=@b ms. Output in V?',-d,'The output is −RC times input slope.']];break
case 18:rows=[
['How many rows in a complete truth table for @a binary inputs?',2**a,'Each input independently doubles the count.'],
['How many data inputs can a multiplexer select from using @a select bits?',2**a,'Each binary address selects one input. There are 2ⁿ addresses.'],
['How many select lines are required by a @P-to-1 multiplexer?',a,'Each bit doubles addressing capacity. Take log₂ of the number of inputs.'],
['How many 2-input OR gates are needed to combine @a signals into one OR without other gates?',a-1,'Each gate reduces the number of uncombined signals by one.'],
['How many minterms are true for an OR of @a distinct variables?',2**a-1,'All input combinations except the all-zero word give one.'],
['An @a-variable function is true exactly when x₁ and x₂ are both one. Count the true minterms.',2**(a-2),'Two bits are fixed. Each remaining bit can be either value.'],
['A decoder has @a inputs with full decoding. Number of outputs?',2**a,'One output is assigned to each input combination.'],
['An @a-bit ripple adder has @b ns carry delay per stage. Worst carry-in to carry-out delay in ns?',d,'The longest carry path traverses every stage.'],
['An @a-variable parity function is one for odd weight. Number of ones in its truth table?',2**(a-1),'Flipping one designated bit pairs odd words with even words.']];break
case 19:rows=[
['An @a-bit binary counter starts at zero. How many states before repetition?',2**a,'Each flip-flop doubles the state space.'],
['Minimum flip-flops for a modulo-@P binary counter?',a,'Take the ceiling of log₂ of the state count.'],
['A Johnson counter uses @a stages and starts cleared. Number of states in its regular cycle?',2*a,'Ones shift in for n clocks and zeros for another n.'],
['A one-hot ring counter uses @a stages. Period in clock cycles?',a,'A single one travels around the ring one position per cycle.'],
['A D flip-flop has inverted output fed back to D. Clock frequency @a MHz. Output frequency (MHz)?',a/2,'Each clock edge toggles Q. Two edges make one cycle.'],
['Clock-to-Q is @a ns, logic delay @b ns and setup time 1 ns. Maximum frequency in MHz ignoring skew?',1000/(c+1),'Sum the three delays for minimum period and take 1000/T in MHz.'],
['An @a-stage asynchronous counter has @b ns delay per stage. Worst settling time (ns)?',d,'The longest transition ripples through all stages, so delays add.'],
['An @a-bit register is loaded serially at @b MHz. Time to load all bits (µs)?',a/b,'One bit arrives each period. Divide bit count by clock rate.'],
['A modulo-@a counter receives @d clock pulses plus 1, starting at 0. Final state?',1,'Whole cycles of the modulus leave the state unchanged. One extra pulse advances to 1.']];break
case 20:rows=[
['An ideal @a-bit unipolar ADC spans 0 to @b V. Find step size (mV), using 2ⁿ equal bins.',1000*b/2**a,'Divide the full input span by 2ⁿ and convert to mV.'],
['Largest signed two’s-complement integer in @a bits?',2**(a-1)-1,'The sign bit has negative weight, leaving n−1 positive bits.'],
['Smallest signed two’s-complement value in @a bits?',-(2**(a-1)),'Only the sign bit is set. It carries weight −2ⁿ⁻¹.'],
['Convert binary '+a.toString(2)+' to decimal.',a,'Sum powers of two at positions containing a one, starting at 2⁰ on the right.'],
['A memory uses @a address lines and @b bits per word. Capacity in bits?',2**a*b,'Multiply addressable words, 2ⁿ, by word width.'],
['How many address lines for @P individually addressable bytes?',a,'A binary address of length n selects 2ⁿ locations.'],
['A CPU runs at @a MHz with @b cycles per instruction. Throughput in million instructions/s?',a/b,'Divide the clock frequency by average cycles per instruction.'],
['An @a-bit DAC uses 5 V reference and output 5D/2ⁿ. Maximum output (V)?',5*(1-2**(-a)),'The largest code is 2ⁿ−1. Substitute it for D.'],
['Ideal quantizer step = @a mV. Maximum rounding error magnitude in mV without overload?',a/2,'Nearest-level rounding has a worst error of half a step.'],
['How many distinct unsigned integers can @a binary digits represent?',2**a,'Multiply two possibilities for each bit.']];break
case 21:rows=[
['Unity negative feedback has forward DC gain @a. Unit step steady-state error for a stable type-0 loop?',1/(1+a),'Use the final value theorem on E=R/(1+G).'],
['A stable unity-feedback loop has velocity constant @a s⁻¹. Steady error to a ramp of slope @b?',b/a,'For a ramp of slope b the error tends to b/Kv.'],
['A first-order system has pole −@a s⁻¹. Time constant in s?',1/a,'Compare the pole with −1/τ.'],
['A first-order unit-gain system has τ=@a s. Step response to a unit step at t=@b s?',1-exp(-b/a),'The step response rises as 1−exp(−t/τ).'],
['For denominator s² + @a s + @H, find natural frequency in rad/s.',a,'Compare the constant term to ωn² and take the square root.'],
['A second-order system has ζ=0.5 and ωn=@a rad/s. Damped frequency in rad/s?',a*sqrt(.75),'Multiply natural frequency by √(1−ζ²).'],
['A unity negative-feedback system has G(s)=@a/(s+@b). Closed-loop pole?',-c,'The characteristic equation is s+b+a=0.'],
['A standard underdamped second-order system has ωd=@a rad/s. First peak time (s)?',pi/a,'The first positive zero of the step-response derivative occurs at π/ωd.'],
['Estimate 2% settling time for ζ=0.5, ωn=@a rad/s using the four-time-constant rule (s).',8/a,'The envelope decays with rate ζωn, so use 4/(ζωn).']];break
case 22:rows=[
['For s³ + @a s² + @b s + K, find the upper stability boundary for positive K.',d,'The Routh first column requires (ab−K)/a > 0. Equality sets the boundary.'],
['A root locus has @c finite poles and @b finite zeros, with no cancellations. How many asymptotes?',a,'Each excess pole leads to one branch ending at infinity.'],
['An open loop has @a poles and no zeros. Smallest positive asymptote angle (degrees) for positive gain?',180/a,'Asymptote angles are odd multiples of 180°/(n−m).'],
['Open-loop poles are 0 and −@a with no finite zeros. Root locus centroid?',-a/2,'Divide the sum of poles minus sum of zeros by the excess pole count.'],
['For K/[s(s+@a)] under unity negative feedback, at what K do the real roots meet?',h/4,'The discriminant of s²+as+K vanishes when a² = 4K.'],
['A characteristic equation is s² + @a s + K − @b = 0. Lower stability boundary in K?',b,'Both lower coefficients must be positive for a monic stable quadratic. Set K−b to zero.'],
['For characteristic equation s² + @H = 0, find positive imaginary-axis frequency (rad/s).',a,'Set s=jω to get −ω²+a² = 0.'],
['The polynomial (s−1)^@a (s+2) has how many right-half-plane roots, counting multiplicity?',a,'The positive root at +1 occurs with the indicated multiplicity.'],
['A strictly proper open loop has @c uncancelled poles and @a finite zeros. Total root locus branches?',c,'Each open-loop pole is the starting point of one branch.']];break
case 23:rows=[
['An open loop has phase −'+(180-a)+'° at gain crossover. Phase margin (degrees)?',a,'Add 180° to the signed phase at unity magnitude.'],
['Loop magnitude at phase crossover is 1/@a. Gain margin (dB)?',20*log10(a),'Invert magnitude and convert the ratio using 20 log₁₀.'],
['A transfer function has @a more poles than zeros. High-frequency asymptotic slope (dB/decade)?',-20*a,'Each excess pole contributes −20 dB per decade.'],
['A = diag(−@a,−@b). Find trace of the state matrix.',-c,'Add the diagonal entries with their signs.'],
['For dx/dt = −@a x with x(0)=@b, find x(1/@a).',b/Math.E,'Multiply the initial state by exp(−at).'],
['A = [[0,1],[−@a,−@b]]. Find the product of its eigenvalues.',a,'The eigenvalue product equals det(A), or 0−1(−a).'],
['A first-order pole is at −@a rad/s. Its phase contribution at @b rad/s (degrees)?',-atan(b/a)*180/pi,'A pole factor contributes −arctan(ω/ωp).'],
['A unity-gain integrator scaled by @a has G(s)=@a/s. Gain crossover (rad/s)?',a,'Solve a/ω = 1.'],
['For A=diag(@a,@c) and B=[1,1]ᵀ, find det of controllability matrix [B AB].',b,'The second column is [a,c]ᵀ. The determinant is c−a.'],
['A system has @a states and @b outputs. How many scalar entries in C for y=Cx?',d,'C maps the state vector to the output and therefore has outputs × states entries.']];break
case 24:rows=[
['An AM envelope has maximum @c V and minimum @a V. Modulation index?',b/(c+a),'Divide the difference between extremes by their sum.'],
['A single-tone AM wave has carrier power @a W and modulation index 0.6. Total power (W)?',1.18*a,'The two sidebands contribute Pc m²/2 together. Add the carrier.'],
['A baseband message extends to @a kHz. Conventional DSB-AM bandwidth in kHz?',2*a,'Both upper and lower sidebands occupy the message bandwidth.'],
['An FM signal has deviation @a kHz and tone frequency @b kHz. Modulation index?',a/b,'Divide peak frequency deviation by modulating frequency.'],
['Peak deviation @a kHz, message bandwidth @b kHz. Estimate FM bandwidth by Carson’s rule (kHz).',2*c,'Use twice the sum of peak deviation and maximum modulating frequency.'],
['A receiver uses high-side injection at @c MHz for a station at @a MHz. Find IF (MHz).',b,'The difference between oscillator and station frequencies is the IF.'],
['A station at @a MHz uses a high-side local oscillator with IF @b MHz. Image frequency in MHz?',a+2*b,'The image is one IF above the oscillator, hence two IFs above the station.'],
['A PM signal has peak phase deviation @a radians and a sinusoidal message at @b kHz. Peak frequency deviation (kHz)?',d,'Differentiate instantaneous phase and divide by 2π. The peak deviation is βfm.'],
['A baseband occupies 0 to @a kHz. Ideal SSB bandwidth (kHz)?',a,'Retaining just one sideband preserves the baseband width.'],
['An unmodulated carrier has peak @a V across @b Ω. Carrier power in W?',h/(2*b),'The sinusoidal RMS voltage is its peak divided by √2. Use Vrms²/R.']];break
case 25:rows=[
['A @P-QAM constellation uses equiprobable fixed-length labels. Bits per symbol?',a,'The label length equals log₂ M.'],
['QPSK carries @a Mbit/s. Symbol rate in Mbaud?',a/2,'Each QPSK symbol carries two bits, halving the rate.'],
['An ideal binary zero-ISI low-pass channel has bandwidth @a kHz. Maximum bit rate in kbit/s?',2*a,'Nyquist signaling allows 2B symbols/s. Binary signaling carries one bit each.'],
['A PCM system samples at @a kHz and uses @b bits/sample. Output rate (kbit/s)?',d,'Multiply samples per second by bits per sample.'],
['A raised-cosine signal at @a kbaud has roll-off 0.5. One-sided baseband bandwidth (kHz)?',.75*a,'Bandwidth is (1+α)Rs/2.'],
['At @a Mbps, how many bits are sent in @b ms?',1000*d,'Multiply bit rate by duration, accounting for mega and milli.'],
['A binary block code maps @a data bits to @c coded bits. Code rate?',a/c,'Divide information length by transmitted block length.'],
['A code has minimum Hamming distance '+(2*a+1)+'. How many arbitrary bit errors can it guarantee to correct?',a,'Unique nearest-codeword decoding works up to floor((dmin−1)/2).'],
['A PCM encoder uses @a bits. Number of quantization levels?',2**a,'All binary words of the stated length give distinct labels.']];break
case 26:rows=[
['Find entropy of @P equally likely outcomes in bits.',a,'For a uniform distribution entropy is log₂ of the outcome count.'],
['A channel has bandwidth @a kHz and linear SNR @b. Shannon capacity in kbit/s?',a*log2(1+b),'Use C = B log₂(1+S/N) with a linear power ratio.'],
['Two independent sources have entropies @a and @b bits. Joint entropy (bits)?',c,'Independence makes conditional entropy equal marginal entropy. Add them.'],
['An event occurs with probability 1/@a. Self-information (bits)?',log2(a),'Information is −log₂ p.'],
['Noise factor is @a. Find noise figure (dB).',10*log10(a),'Convert a power ratio to decibels with 10 log₁₀.'],
['A two-stage cascade has F1=2, F2=@a and G1=@b, all linear. Overall noise factor?',2+(a-1)/b,'Friis formula refers the second stage excess noise back through the first power gain.'],
['H(X)=@a bits and H(X|Y)=1 bit. Find I(X;Y) in bits.',a-1,'Mutual information is the reduction in uncertainty H(X)−H(X|Y).'],
['Noise has two-sided PSD @a nW/Hz over |f|≤@b Hz and is zero elsewhere. Noise power (nW)?',2*d,'Integrate the flat density over positive and negative frequencies.'],
['A signal has power @a mW and noise @b µW. Linear SNR?',1000*a/b,'Convert both powers to µW, then divide signal power by noise power.'],
['A source emits @a ksymbols/s with entropy @b bits per symbol, independently. Information rate (kbit/s)?',d,'Multiply symbol rate by entropy per symbol.']];break
case 27:rows=[
['F = @a x î + @b y ĵ + z k̂. Evaluate divergence.',c+1,'Add each component derivative along its own coordinate.'],
['F = −@a y î + @b x ĵ. Find the z-component of curl.',c,'Compute ∂Fy/∂x − ∂Fx/∂y.'],
['Potential V = @a x² volts. Find Ex at x=@b m (V/m).',-2*d,'Use E = −∇V. The x derivative is 2ax.'],
['A closed surface encloses @a nC. Outward flux of electric displacement in nC?',a,'Gauss’s law equates the closed flux of D to enclosed free charge.'],
['An infinite wire carries @a A. Magnetic field intensity magnitude at @b m (A/m)?',a/(2*pi*b),'Ampère’s law gives H times circumference equal to current.'],
['Flux through each of @a turns increases uniformly at @b Wb/s. Induced emf magnitude (V)?',d,'Faraday’s law gives the rate of change of total flux linkage.'],
['A uniform field @a V/m is normal to a @b m² surface. Electric field flux magnitude (V m)?',d,'Integrate the normal field component over area.'],
['A parallel plate capacitor has vacuum capacitance @a pF. Fill the gap with dielectric of relative permittivity @b. New capacitance (pF)?',d,'C = εA/d, so capacitance scales with relative permittivity.'],
['A lossless medium has εr=@H and μr=1. Wave speed in units of 10⁸ m/s? Use c=3×10⁸ m/s.',3/a,'Divide vacuum speed by √(εrμr).'],
['A point charge @a nC is @b m away in vacuum. Electric field magnitude (V/m)? Use k=9×10⁹.',9*a/(b*b),'Coulomb’s law gives kQ/r². Nano cancels the factor of 10⁹.']];break
case 28:rows=[
['A line with Z₀=@a Ω feeds a real load @b Ω. Signed voltage reflection coefficient?',(b-a)/c,'Subtract Z₀ from ZL and divide by their sum.'],
['Standing-wave maximum is @c V and minimum @a V. VSWR?',c/a,'Divide maximum amplitude by minimum amplitude.'],
['A lossless quarter-wave line has Z₀=@a Ω and load @b Ω. Input impedance (Ω)?',h/b,'A quarter-wave section inverts the load impedance as Z₀²/ZL.'],
['An ideal quarter-wave transformer matches @a Ω to @b Ω. Required characteristic impedance (Ω)?',sqrt(d),'Equate input to source resistance and take the geometric mean.'],
['A plane wave has frequency @a GHz in vacuum. Wavelength in cm? Use c=3×10⁸ m/s.',30/a,'Divide velocity by frequency, then multiply metres by 100.'],
['A line has VSWR @a. Find reflection coefficient magnitude.',(a-1)/(a+1),'Invert S=(1+|Γ|)/(1−|Γ|).'],
['A lossless dielectric has εr=@H and μr=1. Intrinsic impedance (Ω)? Use η₀=377 Ω.',377/a,'Scale free-space impedance by √(μr/εr).'],
['A lossless line has wavelength @a m. Phase constant (rad/m)?',2*pi/a,'One wavelength corresponds to 2π radians of propagation phase.'],
['An incident @a W wave has voltage reflection magnitude 0.5. Power delivered to the load (W)?',.75*a,'Reflected power fraction is |Γ|². The remainder is delivered.']];break
case 29:rows=[
['An air-filled rectangular guide has broad wall @a cm. TE₁₀ cutoff (GHz)? Use c=3×10⁸ m/s.',15/a,'The half-wave cutoff condition gives fc = c/(2a). Convert cm to m.'],
['Isotropic radiation of @a W is measured at @b m. Average density (W/m²)?',a/(4*pi*b*b),'Divide total radiated power by the area of a sphere of radius r.'],
['Antenna directivity is @a and radiation efficiency is 80%. Linear gain?',.8*a,'Gain is directivity times radiation efficiency.'],
['A receiving antenna has linear gain @a and wavelength @b m. Effective area (m²)?',a*b*b/(4*pi),'Use Ae = Gλ²/(4π) for polarization and impedance match.'],
['Find the ideal half-wave dipole length (cm) at @a GHz. Ignore end effects and use c=3×10⁸ m/s.',15/a,'Compute c/f, divide by two and convert metres to centimetres.'],
['A uniform aperture has physical area @a m² and aperture efficiency 60%. Effective area (m²)?',.6*a,'Multiply the physical area by aperture efficiency.'],
['An antenna has radiation resistance @a Ω and loss resistance @b Ω. Efficiency as a fraction?',a/c,'The same current flows through the loss and radiation resistances. Take the ratio Rrad/(Rrad+Rloss).'],
['Maximum radiation intensity is @a W/sr and radiated power @b W. Directivity (linear)?',4*pi*a/b,'Divide maximum intensity by the spherical mean P/(4π).'],
['A guide operates at @c GHz above its @a GHz cutoff. Find group speed as a fraction of medium wave speed.',sqrt(1-h/(c*c)),'For a lossless hollow guide vg/v = √(1−(fc/f)²).'],
['A transmit antenna has @a W input and linear gain @b. Equivalent isotropically radiated power (W)?',d,'EIRP is accepted power multiplied by gain in the direction of interest.']];break
}
let [q,x,why]=v>=10&&v<34&&m===2&&j!==9&&(v+t)%4!==0&&j===(4*(v-10)+3*t+(t===1?2:t===2?1:t<6?(t===3+(v-9)%3||t===3+(v-8)%3?2:1):((t-6-7*(v-10)+168)%24<20?1:0)))%10?challenge(t,j,v):rows[j];q=q.replace(/@([abcdHP])/g,(_,k)=>({a,b,c,d,H:h,P:2**a})[k])
q=q.replace(/\bAn (?!8\b|11\b|18\b)(?=\d)/g,'A ').replace(/\bA (?=(?:8|11|18)\b)/g,'An ').replace(/an (?!8\b|11\b|18\b)(?=\d)/g,'a ')
let ans=fmt(x),sol=why+' The result is '+ans+'.'
if((seed+j)%5<2)return {id,t,m,stem:q+' Round to three decimal places if needed.',type:'NAT',key:ans,sol}
let other=[...new Set(mix([x*2,x/2,x+1,x+2,x*1.5,x*.75,x+3,x+4],seed+20).map(fmt))].filter(s=>s!==ans).slice(0,3)
return choice(q,[ans],other,sol)
}
const range=n=>Array.from({length:n},(_,i)=>i)
function practice(t,v){return mix(range(10),t+v*200).map((j,i)=>make(t,j,v,i<5?1:2))}
function mock(v){
let out=[],seen={}
function add(t,m){
let n=seen[t]||0;seen[t]=n+1
let k=(v*4+n+t*3)%10
if(t>=6&&n===1&&[6,9,11,14,16,18,19,21,22,25,28].includes(t)&&((v+t)%3===0 || (t===6&&v===12)))k=9
if(t>=6&&n===0&&k===9&&((v+t)%3===0 || (t===6&&v===12)))k=4
out.push(make(t,k,10+v,m))
}
for(let i=0;i<10;i++)add(i%3,i<5?1:2)
for(let m=1;m<=2;m++){
let count=m===1?5:4
for(let i=0;i<count;i++)add(3+(v+i+m)%3,m)
for(let i=0;i<(m==1?20:26);i++)add(6+(v*7+i+(m===2?20:0))%24,m)
}
return out
}
