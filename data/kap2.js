// Kapitel 2: Aufgaben (Wahr/Falsch) und Multiple Choice. Format siehe README.
AUFGABEN.push(
{"id":"p250117-1","src":"Prüfung 17.1.2025 · Frage 1","sec":"2.6",
 "stem":"Sei $X$ ein unendlichdimensionaler Vektorraum, und sei $S$ ein Erzeugendensystem von $X$.",
 "s":[
  {"t":"$S$ ist unendlich.","a":1,"w":"Jedes Erzeugendensystem enthält eine Basis. Wäre $S$ endlich, dann hätte $X$ eine endliche Basis und damit endliche Dimension. Das widerspricht der Voraussetzung."},
  {"t":"$S$ hat eine endliche linear unabhängige Teilmenge.","a":1,"w":"Es wird nur eine einzige endliche linear unabhängige Teilmenge gesucht. $\\emptyset$ geht immer. Auch $\\{s\\}$ mit einem $s\\in S$, $s\\ne0$ ist eine."},
  {"t":"$S$ hat eine unendliche linear unabhängige Teilmenge.","a":1,"w":"$S$ enthält eine Basis $B$ von $X$. Weil $X$ unendlichdimensional ist, hat $B$ unendlich viele Elemente. $B$ ist die gesuchte unendliche linear unabhängige Teilmenge."}
 ]},
{"id":"p250117-4","src":"Prüfung 17.1.2025 · Frage 4","sec":"2.6",
 "stem":"Sei $X$ ein Vektorraum mit mindestens zwei Elementen über einem Körper $K$ der Charakteristik 0.",
 "s":[
  {"t":"Ist die Dimension von $X$ endlich, so ist auch $X$ endlich.","a":0,"w":"In Charakteristik 0 sind $1,\\ 1+1,\\ 1+1+1,\\dots$ alle verschieden, $K$ ist also unendlich. Schon die Vielfachen eines einzigen Vektors $x\\ne0$ sind dann unendlich viele.\nGegenbeispiel: $X=\\Q$ über $\\Q$ hat Dimension 1, aber unendlich viele Elemente."},
  {"t":"Die Dimension von $X$ ist unendlich.","a":0,"w":"Die Dimension zählt Basisvektoren, nicht die Elemente des Raums.\nGegenbeispiel: $X=\\Q$ über $\\Q$ hat mindestens zwei Elemente und Charakteristik 0, aber nur Dimension 1."},
  {"t":"$X$ ist unendlich.","a":1,"w":"$X$ hat mindestens zwei Elemente, also gibt es ein $x\\ne0$. Die Vielfachen $\\lambda x$ mit $\\lambda\\in K$ sind alle verschieden: Aus $\\lambda x=\\mu x$ folgt $(\\lambda-\\mu)x=0$, also $\\lambda=\\mu$. $K$ ist wegen Charakteristik 0 unendlich, also auch $X$."}
 ]},
{"id":"p250117-11","src":"Prüfung 17.1.2025 · Frage 11","sec":"2.6",
 "stem":"Sei $V$ unendlichdimensional, $B\\subseteq V$ eine Basis, $C\\subseteq V$ endlich und linear unabhängig. $S\\coloneqq \\{B'\\subseteq B\\mid C\\cup B'\\text{ ist linear unabhängig}\\}$, geordnet durch $\\subseteq$.",
 "s":[
  {"t":"$S$ enthält sowohl eine endliche, als auch eine unendliche Menge.","a":1,"w":"Endlich: $\\emptyset\\in S$, denn $C\\cup\\emptyset=C$ ist linear unabhängig.\nUnendlich: Die endlich vielen Vektoren aus $C$ benutzen in ihrer Darstellung nur endlich viele Basisvektoren. Nenne diese Menge $B_0$. Dann ist $B'=B\\setminus B_0$ unendlich. $C\\cup B'$ ist linear unabhängig, weil $C$ in $[B_0]$ liegt und $[B_0]\\cap[B']=\\{0\\}$ ist."},
  {"t":"$S$ enthält ein maximales Element $B'$, und $B'$ ist eine Basis von $V$.","a":0,"w":"Ein maximales $B'$ gibt es zwar, aber $B'$ allein ist im Allgemeinen keine Basis.\nGegenbeispiel: Sei $C$ nichtleer und $c\\in C$. Weil $C\\cup B'$ linear unabhängig ist, liegt $c$ nicht in $[B']$. Also erzeugt $B'$ nicht ganz $V$. Die Basis ist erst $B'\\cup C$."},
  {"t":"$S$ enthält ein maximales Element $B'$, und $B'\\cup C$ ist eine Basis von $V$.","a":1,"w":"Ein maximales $B'$ gibt es nach dem Lemma von Zorn, denn die Vereinigung einer Kette in $S$ liegt wieder in $S$.\nIst $B'$ maximal, dann kann man kein weiteres $b\\in B$ dazunehmen. Jedes $b\\in B$ liegt also schon in $[C\\cup B']$. Damit enthält diese Hülle ganz $B$ und ist gleich $V$. Außerdem ist $C\\cup B'$ linear unabhängig, also eine Basis."}
 ]},
{"id":"p250117-12","src":"Prüfung 17.1.2025 · Frage 12","sec":"2.8",
 "stem":"Sei $V$ 3-dimensional über $K$ mit $\\ch K=0$, $c\\in V\\setminus \\{0\\}$ und $\\{b_1,b_2\\}$ ein Erzeugendensystem eines Komplements von $[\\{c\\}]$ in $V$.",
 "s":[
  {"t":"$\\{b_1,b_2,b_1+b_2\\}$ ist linear unabhängig.","a":0,"w":"Der dritte Vektor ist die Summe der ersten beiden. Also ist $1\\cdot b_1+1\\cdot b_2-1\\cdot(b_1+b_2)=0$ eine Linearkombination mit Koeffizienten $\\ne0$, die 0 ergibt."},
  {"t":"$\\{c,b_1,b_2\\}$ ist linear unabhängig.","a":1,"w":"Ein Komplement von $[\\{c\\}]$ hat Dimension $3-1=2$. Zwei Vektoren, die einen zweidimensionalen Raum erzeugen, sind eine Basis davon. Also ist $\\{b_1,b_2\\}$ eine Basis des Komplements. Zusammen mit der Basis $\\{c\\}$ von $[\\{c\\}]$ ergibt das eine Basis von $V$, und die ist linear unabhängig."},
  {"t":"$\\{c,b_1,b_1+b_2\\}$ ist linear unabhängig.","a":1,"w":"Es ist $b_2=(b_1+b_2)-b_1$, also erzeugen $b_1$ und $b_1+b_2$ denselben Raum wie $b_1$ und $b_2$. Dieser Raum ist ein zweidimensionales Komplement von $[\\{c\\}]$. Daher ist auch $\\{c,\\,b_1,\\,b_1+b_2\\}$ eine Basis von $V$."}
 ]},
{"id":"p250117-13","src":"Prüfung 17.1.2025 · Frage 13","sec":"2.8",
 "stem":"Sei $V$ 3-dimensional über $K$ mit $\\ch K=0$, $c\\in V\\setminus \\{0\\}$ und $\\{b_1,b_2\\}$ ein Erzeugendensystem eines Komplements von $[\\{c\\}]$ in $V$.",
 "s":[
  {"t":"$[\\{b_1+c,\\,b_2+c\\}]$ ist ein Komplement von $[\\{c\\}]$ in $V$.","a":1,"w":"Zusammen mit $c$ bekommt man $b_1=(b_1+c)-c$ und $b_2=(b_2+c)-c$ zurück. Die drei Vektoren $c,\\ b_1+c,\\ b_2+c$ erzeugen also $V$. Wegen $\\dim V=3$ sind sie eine Basis. Teilt man eine Basis auf, sind die beiden Hüllen komplementär, hier $[\\{c\\}]$ und $[\\{b_1+c,b_2+c\\}]$."},
  {"t":"$[\\{b_1+c,\\,b_2+c\\}]=[\\{b_1,b_2\\}]$.","a":0,"w":"Angenommen, die Hüllen wären gleich. Dann läge $b_1+c$ in $[\\{b_1,b_2\\}]$, also auch $c=(b_1+c)-b_1$. Aber $[\\{b_1,b_2\\}]$ ist ein Komplement von $[\\{c\\}]$ und trifft diese Gerade nur in 0. Wegen $c\\ne0$ ist das ein Widerspruch."},
  {"t":"$[\\{b_1+c+c,\\,b_2+c+c\\}]=[\\{b_1,b_2\\}]$.","a":0,"w":"Angenommen, die Hüllen wären gleich. Dann läge $b_1+2c$ und damit auch $2c$ in $[\\{b_1,b_2\\}]$. In Charakteristik 0 ist $2c\\ne0$. Ein Vektor $\\ne0$ aus $[\\{c\\}]$ kann aber nicht im Komplement liegen, ein Widerspruch.\nMerke: In Charakteristik 2 wäre $2c=0$, und die Hüllen wären gleich. Deshalb steht die Charakteristik in der Angabe."}
 ]},
{"id":"p250117-14","src":"Prüfung 17.1.2025 · Frage 14","sec":"2.8",
 "stem":"Sei $V$ 3-dimensional über $K$ mit $\\ch K=0$, $c\\in V\\setminus \\{0\\}$ und $\\{b_1,b_2\\}$ ein Erzeugendensystem eines Komplements von $[\\{c\\}]$ in $V$.",
 "s":[
  {"t":"$[\\{c\\}]$ besitzt unendlich viele paarweise verschiedene Komplemente in $V$.","a":1,"w":"Für jedes $\\lambda\\in K$ ist $W_\\lambda=[\\{b_1+\\lambda c,\\;b_2\\}]$ ein Komplement, denn zusammen mit $c$ erhält man $b_1$ und $b_2$ zurück.\nDie $W_\\lambda$ sind alle verschieden: Lägen $b_1+\\lambda c$ und $b_1+\\mu c$ im selben $W$, dann auch ihre Differenz $(\\lambda-\\mu)c$, und das geht nur für $\\lambda=\\mu$. In Charakteristik 0 ist $K$ unendlich, also gibt es unendlich viele."},
  {"t":"Wenn $U$, $W$ Komplemente von $[\\{c\\}]$ in $V$ sind, dann hat ihr Schnitt mindestens 2 Elemente.","a":1,"w":"Komplemente von $[\\{c\\}]$ haben Dimension 2. Nach der Dimensionsformel ist $\\dim(U\\cap W)=2+2-\\dim(U+W)\\ge4-3=1$. Der Schnitt enthält also einen Vektor $\\ne0$ und die 0, das sind mindestens 2 Elemente."},
  {"t":"Wenn $U$, $W$ verschiedene Komplemente von $[\\{c\\}]$ in $V$ sind, dann ist $V$ die Summe von $U$ und $W$.","a":1,"w":"$U$ und $W$ sind verschieden und haben beide Dimension 2. Daher kann $W$ nicht in $U$ liegen, und $U+W$ ist echt größer als $U$. Also ist $\\dim(U+W)\\ge3=\\dim V$ und damit $U+W=V$."}
 ]},
{"id":"p250131-1","src":"Prüfung 31.1.2025 · Frage 1","sec":"2.6",
 "stem":"Sei $Y$ ein endlichdimensionaler Vektorraum über einem unendlichen Körper und $S$ eine nichtleere linear unabhängige Teilmenge von $Y$.",
 "s":[
  {"t":"$S$ läßt sich zu einem unendlichen Erzeugendensystem von $Y$ erweitern.","a":1,"w":"$S$ enthält einen Vektor $v\\ne0$, also ist $Y\\ne\\{0\\}$. Über einem unendlichen Körper hat $Y$ dann unendlich viele Elemente, schon die Vielfachen von $v$ genügen. $Y$ selbst ist ein unendliches Erzeugendensystem von $Y$, das $S$ enthält."},
  {"t":"$S$ ist endlich.","a":1,"w":"In einem Raum der Dimension $n$ hat jede linear unabhängige Menge höchstens $n$ Elemente. $Y$ ist endlichdimensional, also ist $S$ endlich."},
  {"t":"Es existiert eine endliche Basis $B\\subseteq S$ von $Y$.","a":0,"w":"$S$ ist linear unabhängig, muss aber nicht erzeugen.\nGegenbeispiel: $Y=\\R^2$ und $S=\\{e_1\\}$. Die Teilmengen von $S$ sind $\\emptyset$ und $\\{e_1\\}$, und keine davon ist eine Basis des $\\R^2$."}
 ]},
{"id":"p250131-2","src":"Prüfung 31.1.2025 · Frage 2","sec":"2.6",
 "stem":"Sei $X$ ein Vektorraum über dem Körper $\\Z_2$.",
 "s":[
  {"t":"Wenn $X$ eine 3-elementige linear unabhängige Teilmenge hat, so hat $X$ mindestens 9 Elemente.","a":0,"w":"Ein Raum der Dimension $n$ über $\\Z_2$ hat genau $2^n$ Elemente.\nGegenbeispiel: $X=(\\Z_2)^3$ enthält die drei linear unabhängigen Vektoren $e_1,e_2,e_3$ und hat nur $2^3=8$ Elemente."},
  {"t":"Wenn $X$ unendlich ist, so hat $X$ eine unendliche linear unabhängige Teilmenge.","a":1,"w":"Angenommen, alle linear unabhängigen Teilmengen wären endlich. Dann hätte $X$ eine endliche Basis mit $n$ Elementen und nur $2^n$ Vektoren. Das widerspricht der Voraussetzung, dass $X$ unendlich ist. Also ist die Basis unendlich."},
  {"t":"Wenn $X$ eine 3-elementige linear abhängige Teilmenge hat, so hat $X$ mindestens 4 Elemente.","a":1,"w":"$X$ hat mindestens die 3 Elemente dieser Teilmenge. Ein endlicher Raum über $\\Z_2$ hat aber $2^n$ Elemente, also 1, 2, 4, 8 und so weiter. Die kleinste dieser Zahlen, die mindestens 3 ist, ist 4. Ist $X$ unendlich, stimmt es sowieso."}
 ]},
{"id":"p250131-5","src":"Prüfung 31.1.2025 · Frage 5","sec":"2.4",
 "stem":"Sei $W$ ein Vektorraum über $K\\;\\allowbreak (W\\ne \\{0\\})$. Auf der Potenzmenge $2^W$ definieren wir $R(M,M')\\mathrel{:\\Leftrightarrow}[M]\\subseteq [M']$.",
 "s":[
  {"t":"$R$ ist eine Halbordnung.","a":0,"w":"Für eine Halbordnung fehlt die Antisymmetrie, denn verschiedene Mengen können dieselbe Hülle haben.\nGegenbeispiel: Sei $v\\ne0$, $M=\\{v\\}$ und $M'=\\{v,0\\}$. Beide Hüllen sind $[v]$, also gilt $R(M,M')$ und $R(M',M)$, aber $M\\ne M'$."},
  {"t":"$\\exists M\\in 2^W\\;\\allowbreak \\forall M'\\in 2^W\\;\\allowbreak (R(M,M'))$.","a":1,"w":"Gesucht ist eine Menge, deren Hülle in jeder anderen Hülle enthalten ist. Das leistet $M=\\emptyset$: Es ist $[\\emptyset]=\\{0\\}$, und $0$ liegt in jedem Unterraum $[M']$."},
  {"t":"$R$ ist eine Äquivalenzrelation.","a":0,"w":"Die Symmetrie fehlt, denn $\\subseteq$ geht nur in eine Richtung.\nGegenbeispiel: $R(\\emptyset,W)$ gilt wegen $\\{0\\}\\subseteq W$. $R(W,\\emptyset)$ hieße $W\\subseteq\\{0\\}$, und das ist wegen $W\\ne\\{0\\}$ falsch."}
 ]},
{"id":"p250131-6","src":"Prüfung 31.1.2025 · Frage 6","sec":"2.8",
 "stem":"Sei $V$ unendlichdimensional, $U$ ein endlichdimensionaler Unterraum. Auf $V$ sei $R(u,v)\\mathrel{:\\Leftrightarrow}u-v\\in U$.",
 "s":[
  {"t":"Es existiert ein unendlichdimensionaler Unterraum $W\\le V$, sodass $R(u,v)$ für alle $u,v\\in W$ gilt.","a":0,"w":"Setze $v=0$, das liegt in jedem Unterraum $W$. Dann muss $u-0=u\\in U$ für alle $u\\in W$ gelten, also $W\\subseteq U$. $U$ ist endlichdimensional, also kann $W$ nicht unendlichdimensional sein."},
  {"t":"$R$ ist eine Äquivalenzrelation.","a":1,"w":"Reflexiv: $v-v=0\\in U$.\nSymmetrisch: Mit $u-v\\in U$ liegt auch $v-u=-(u-v)$ in $U$.\nTransitiv: Mit $u-v$ und $v-w$ liegt auch die Summe $u-w$ in $U$.\nBenutzt wird nur, dass $U$ ein Unterraum ist."},
  {"t":"Es existiert $M\\subseteq V$ unendlich, sodass $\\lnot R(u,v)$ für alle verschiedenen $u,v\\in M$ gilt.","a":1,"w":"Wähle ein Komplement $W$ von $U$. Es ist unendlichdimensional, weil sonst $V=U+W$ endlichdimensional wäre. Sei $M$ eine Basis von $W$, also eine unendliche Menge. Für verschiedene $u,v\\in M$ ist $u-v\\ne0$ und liegt in $W$. Wegen $U\\cap W=\\{0\\}$ liegt $u-v$ nicht in $U$, also gilt $\\lnot R(u,v)$."}
 ]},
{"id":"p250131-10","src":"Prüfung 31.1.2025 · Frage 10","sec":"2.8",
 "stem":"Sei $R$ ein 5-dimensionaler Vektorraum, $a,b,c\\in R$ linear unabhängig, $W$ ein Komplement von $[\\{a,b,c\\}]$ und $U$ ein Komplement von $W$ in $R$.",
 "s":[
  {"t":"$\\{a,b,c\\}\\cap [U]$ ist nicht leer.","a":0,"w":"$[\\{a,b,c\\}]$ und $U$ sind zwei Komplemente desselben $W$. Sie müssen nicht gleich sein.\nGegenbeispiel: Sei $\\{w_1,w_2\\}$ eine Basis von $W$ und $U=[\\{a+w_1,\\;b+w_1,\\;c+w_2\\}]$. Zusammen mit $w_1,w_2$ bekommt man $a,b,c$ zurück, also ist $U$ ein Komplement von $W$. Läge $a$ in $U$, dann auch $w_1=(a+w_1)-a$. Wegen $U\\cap W=\\{0\\}$ geht das nicht. Genauso liegen $b$ und $c$ nicht in $U$."},
  {"t":"$[\\{a,b,c\\}]=[U]$.","a":0,"w":"Beide Räume sind Komplemente von $W$, aber Komplemente sind nicht eindeutig.\nGegenbeispiel: Sei $\\{w_1,w_2\\}$ eine Basis von $W$ und $U=[\\{a+w_1,\\;b,\\;c\\}]$. Auch das ist ein Komplement von $W$. Es enthält $a$ nicht, denn sonst läge $w_1=(a+w_1)-a$ in $U\\cap W=\\{0\\}$."},
  {"t":"$[\\{a,b,c\\}]\\cap [U]$ ist ein Unterraum der Dimension mindestens 1.","a":1,"w":"$W$ hat Dimension $5-3=2$, also hat $U$ Dimension $5-2=3$. Zwei dreidimensionale Räume in einem fünfdimensionalen müssen sich treffen: $\\dim([\\{a,b,c\\}]\\cap U)=3+3-\\dim(\\text{Summe})\\ge6-5=1$."}
 ]},
{"id":"p250131-12","src":"Prüfung 31.1.2025 · Frage 12","sec":"2.8",
 "stem":"Sei $u\\in V$ und $b_1,b_2,\\dots$ verschiedene Vektoren, die eine Basis eines Komplements von $[\\{u\\}]$ bilden. $c_0\\coloneqq u$, $c_i\\coloneqq b_i+c_{i-1}\\;\\allowbreak (i\\ge 1)$, also $c_i=u+b_1+\\dots+b_i$.",
 "s":[
  {"t":"$\\{c_1,c_2,\\dots \\}$ ist eine Basis eines Komplements von $[\\{u\\}]$.","a":1,"w":"Alles erzeugt: Aus $u$ und den $c_i$ bekommt man $b_1=c_1-u$ und $b_j=c_j-c_{j-1}$ für $j\\ge2$ zurück.\nDirekt und linear unabhängig: Sei $\\lambda_1c_1+\\dots+\\lambda_nc_n\\in[\\{u\\}]$. Der Vektor $b_n$ kommt nur in $c_n$ vor, also ist $\\lambda_n=0$. Danach kommt $b_{n-1}$ nur noch in $c_{n-1}$ vor, also $\\lambda_{n-1}=0$, und so weiter. Alle $\\lambda_i$ sind 0."},
  {"t":"Die Hülle von $\\{c_1,c_2,\\dots \\}$ ist gleich der Hülle von $\\{b_1,b_2,\\dots \\}$.","a":0,"w":"In jedem $c_i$ steckt der Vektor $u$, und den erreicht man mit den $b_i$ nicht.\nGegenbeispiel: Sei $u\\ne0$. Läge $c_1=u+b_1$ in der Hülle der $b_i$, dann auch $u=c_1-b_1$. Diese Hülle ist aber ein Komplement von $[\\{u\\}]$ und enthält $u$ nicht."},
  {"t":"$\\{c_0,c_1,\\dots \\}$ ist ein Erzeugendensystem von $V$.","a":1,"w":"Die Menge enthält $c_0=u$. Außerdem bekommt man alle $b_i=c_i-c_{i-1}$. Der Vektor $u$ erzeugt $[\\{u\\}]$, und die $b_i$ erzeugen ein Komplement davon. Zusammen ist das ganz $V$."}
 ]},
{"id":"p250131-13","src":"Prüfung 31.1.2025 · Frage 13","sec":"2.6",
 "stem":"Sei $V$ unendlichdimensional, $Y\\subseteq V$ ein Erzeugendensystem, $M\\subseteq V$ endlich. $T\\coloneqq \\{S\\subseteq Y\\mid [S]\\supseteq M\\}$, halbgeordnet durch $\\subseteq$.",
 "s":[
  {"t":"$T$ hat ein maximales Element.","a":1,"w":"$Y$ selbst liegt in $T$, denn $[Y]=V\\supseteq M$. Alle anderen Elemente von $T$ sind Teilmengen von $Y$. Also ist $Y$ sogar das größte Element und damit auch maximal."},
  {"t":"$T$ enthält eine endliche linear unabhängige Menge.","a":1,"w":"Jeder der endlich vielen Vektoren aus $M$ ist eine Linearkombination von endlich vielen Vektoren aus $Y$. Insgesamt braucht man also nur eine endliche Menge $S_0\\subseteq Y$. Wirft man daraus überflüssige Vektoren weg, bleibt eine linear unabhängige Menge $S$ mit derselben Hülle. Also ist $[S]\\supseteq M$ und $S\\in T$."},
  {"t":"$T$ ist eine unendliche Kette.","a":0,"w":"In einer Kette müssten je zwei Mengen vergleichbar sein.\nGegenbeispiel: Um $M$ zu erzeugen, genügt eine endliche Teilmenge $S_0\\subseteq Y$. $Y$ ist unendlich, also gibt es verschiedene $y_1,y_2\\in Y\\setminus S_0$. Dann liegen $Y\\setminus\\{y_1\\}$ und $Y\\setminus\\{y_2\\}$ beide in $T$, aber keine der beiden Mengen enthält die andere."}
 ]},
{"id":"p250307-11","src":"Prüfung 7.3.2025 · Frage 11","sec":"2.5",
 "stem":"Seien $b_1,b_2,\\dots \\in V$ verschiedene Vektoren, die eine Basis von $V$ bilden, $c_i\\coloneqq b_{i+2}+b_{i+1}+b_i\\;\\allowbreak (i\\ge 1)$.",
 "s":[
  {"t":"$\\{c_1,c_2,\\dots \\}$ ist linear unabhängig.","a":1,"w":"Angenommen, eine Linearkombination $\\sum\\lambda_ic_i$ ist 0, aber nicht alle $\\lambda_i$ sind 0. Sei $i$ der kleinste Index mit $\\lambda_i\\ne0$.\nDer Vektor $b_i$ kommt nur in $c_{i-2}$, $c_{i-1}$ und $c_i$ vor. Die ersten beiden haben Koeffizient 0, also steht vor $b_i$ insgesamt genau $\\lambda_i\\ne0$. Das widerspricht der linearen Unabhängigkeit der $b_j$."},
  {"t":"$\\{b_1,b_2\\}\\cup \\{c_1,c_2,\\dots \\}$ ist ein Erzeugendensystem von $V$.","a":1,"w":"Aus $c_1=b_3+b_2+b_1$ bekommt man $b_3=c_1-b_2-b_1$. Danach liefert $c_2$ den Vektor $b_4=c_2-b_3-b_2$, und so weiter. Der Reihe nach liegt jedes $b_n$ in der Hülle, also ganz $V$."},
  {"t":"$\\{b_1\\}\\cup \\{c_1,c_2,\\dots \\}$ ist ein Erzeugendensystem von $V$.","a":0,"w":"Ohne $b_2$ kommt die Rekursion nicht in Gang. Um zu beweisen, dass $b_2$ nicht erreichbar ist, sucht man eine Linearform $\\varphi$, die auf allen angegebenen Vektoren 0 ist, auf $b_2$ aber nicht.\nGegenbeispiel: Setze $\\varphi(b_1)=0$, $\\varphi(b_2)=1$ und weiter $\\varphi(b_{i+2})=-\\varphi(b_{i+1})-\\varphi(b_i)$. Auf einer Basis darf man die Werte frei wählen. Dann ist $\\varphi(c_i)=0$ für alle $i$, also ist $\\varphi$ auf der ganzen Hülle von $\\{b_1,c_1,c_2,\\dots\\}$ null. Wegen $\\varphi(b_2)=1$ liegt $b_2$ nicht darin."}
 ]},
{"id":"p250307-15","src":"Prüfung 7.3.2025 · Frage 15","sec":"2.5",
 "stem":"Sei $V$ ein Vektorraum.",
 "s":[
  {"t":"Der Durchschnitt zweier Erzeugendensysteme von $V$ ist ein Erzeugendensystem von $V$.","a":0,"w":"Der Durchschnitt kann viel zu klein werden.\nGegenbeispiel: Im $\\R^2$ erzeugen $\\{e_1,e_2\\}$ und $\\{e_1+e_2,\\,e_2\\}$ jeweils den ganzen Raum. Ihr Durchschnitt $\\{e_2\\}$ erzeugt nur eine Gerade."},
  {"t":"Der Durchschnitt zweier Basen von $V$ ist eine Basis von $V$.","a":0,"w":"Alle Basen haben gleich viele Elemente. Der Durchschnitt zweier verschiedener endlicher Basen hat weniger und kann daher keine Basis sein.\nGegenbeispiel: Im $\\R^2$ sind $\\{e_1,e_2\\}$ und $\\{e_1+e_2,\\,e_2\\}$ Basen, der Durchschnitt $\\{e_2\\}$ ist keine."},
  {"t":"Wenn $V$ unendliche Dimension hat, dann gibt es unendlich viele verschiedene Basen von $V$.","a":1,"w":"Sei $B$ eine Basis und $b_1,b_2,b_3,\\dots$ verschiedene Vektoren daraus. Ersetzt man $b_1$ durch $b_1+b_n$ mit $n\\ge2$, erhält man wieder eine Basis, denn $b_1=(b_1+b_n)-b_n$ ist noch erreichbar. Verschiedene $n$ geben verschiedene Basen, also gibt es unendlich viele. Das funktioniert sogar über $\\Z_2$."}
 ]},
{"id":"p230317-7","src":"Prüfung 17.3.2023 · Frage 7","sec":"2.8",
 "stem":"Sei $V$ ein endlichdimensionaler Vektorraum mit Dimension $n\\ge2$, und seien $X_1,X_2\\subseteq V$ Unterräume mit $X_1+X_2=V$.",
 "s":[
  {"t":"Ist $B$ eine Basis von $X_1\\cap X_2$ und $C_i$ eine Basis eines Komplements von $X_1\\cap X_2$ in $X_i\\;\\allowbreak (i=1,2)$, so ist $B\\cup C_1\\cup C_2$ eine Basis von $V$.","a":1,"w":"$B\\cup C_1$ ist eine Basis von $X_1$ und $B\\cup C_2$ eine von $X_2$. Zusammen erzeugen sie $X_1+X_2=V$.\nDie Anzahl passt auch. Mit $d=\\dim(X_1\\cap X_2)$ sind es $d+(\\dim X_1-d)+(\\dim X_2-d)=\\dim X_1+\\dim X_2-d$ Vektoren, und das ist nach der Dimensionsformel genau $\\dim V$. Ein Erzeugendensystem mit $\\dim V$ Vektoren ist eine Basis."},
  {"t":"Ist $D_i$ eine Basis von $X_i$, so ist $|D_1|+|D_2|=n$.","a":0,"w":"Der Schnitt wird dabei doppelt gezählt. Richtig ist $|D_1|+|D_2|=n+\\dim(X_1\\cap X_2)$.\nGegenbeispiel: $X_1=X_2=V$. Dann ist $|D_1|+|D_2|=2n\\ne n$."},
  {"t":"Ist $D_i$ Basis von $X_i$ und $|D_1|+|D_2|=n$, so ist $X_1$ ein Komplement von $X_2$.","a":1,"w":"Nach der Dimensionsformel ist $n=\\dim(X_1+X_2)=|D_1|+|D_2|-\\dim(X_1\\cap X_2)=n-\\dim(X_1\\cap X_2)$. Also ist $X_1\\cap X_2=\\{0\\}$. Zusammen mit $X_1+X_2=V$ ist das die Definition eines Komplements."}
 ]},
{"id":"p230317-15","src":"Prüfung 17.3.2023 · Frage 15 (auch 3.5.2019)","sec":"2.5",
 "stem":"Sei $V$ ein Vektorraum.",
 "s":[
  {"t":"Der Durchschnitt zweier Erzeugendensysteme von $V$ ist ein Erzeugendensystem von $V$.","a":0,"w":"Der Durchschnitt kann viel zu klein werden.\nGegenbeispiel: Im $\\R^2$ erzeugen $\\{e_1,e_2\\}$ und $\\{e_1+e_2,\\,e_2\\}$ jeweils den ganzen Raum. Ihr Durchschnitt $\\{e_2\\}$ erzeugt nur eine Gerade."},
  {"t":"Der Durchschnitt zweier Basen von $V$ ist eine Basis von $V$.","a":0,"w":"Alle Basen haben gleich viele Elemente. Der Durchschnitt zweier verschiedener endlicher Basen hat weniger und kann daher keine Basis sein.\nGegenbeispiel: Im $\\R^2$ sind $\\{e_1,e_2\\}$ und $\\{e_1+e_2,\\,e_2\\}$ Basen, der Durchschnitt $\\{e_2\\}$ ist keine."},
  {"t":"Wenn $V$ endliche Dimension hat, dann gibt es nur endlich viele verschiedene Basen von $V$.","a":0,"w":"Endliche Dimension heißt nur, dass jede Basis endlich viele Elemente hat. Über die Anzahl der Basen sagt das nichts.\nGegenbeispiel: $V=\\R$ über $\\R$ hat Dimension 1, und $\\{t\\}$ ist für jedes $t\\ne0$ eine Basis. Nur über endlichen Körpern gibt es in endlicher Dimension endlich viele Basen."}
 ]},
{"id":"p230131-6","src":"Prüfung 31.1.2023 · Frage 6","sec":"2.8",
 "stem":"Sei $V$ ein endlichdimensionaler Vektorraum mit $\\dim V\\ge2$, und seien $X,Y\\subseteq V$ Unterräume mit $X+Y=V$.",
 "s":[
  {"t":"Ist $D$ eine Basis von $V$, so ist $D\\cap X$ eine Basis von $X$.","a":0,"w":"Eine Basis von $V$ muss keinen einzigen Vektor in $X$ haben.\nGegenbeispiel: Im $\\R^2$ seien $X=[e_1]$, $Y=[e_2]$ und $D=\\{e_1+e_2,\\,e_2\\}$. Dann ist $D\\cap X=\\emptyset$, aber $X\\ne\\{0\\}$."},
  {"t":"Ist $B$ eine Basis von $X$ und $C$ eine von $Y$, so ist $B\\cup C$ eine Basis von $V$.","a":0,"w":"$B\\cup C$ erzeugt zwar $V$, kann aber zu viele Vektoren enthalten.\nGegenbeispiel: $X=Y=V=\\R^2$, $B=\\{e_1,e_2\\}$ und $C=\\{e_1+e_2,\\,e_2\\}$. Dann hat $B\\cup C$ drei Elemente, und drei Vektoren im $\\R^2$ sind linear abhängig."},
  {"t":"Ist $B$ Basis von $X$, $C$ Basis von $Y$ und $B\\cap C$ Basis von $X\\cap Y$, so ist $B\\cup C$ eine Basis von $V$.","a":1,"w":"$B\\cup C$ erzeugt $X+Y=V$. Die Anzahl ist $|B|+|C|-|B\\cap C|=\\dim X+\\dim Y-\\dim(X\\cap Y)$, und das ist nach der Dimensionsformel $\\dim V$. Ein Erzeugendensystem mit $\\dim V$ Elementen ist eine Basis."}
 ]},
{"id":"p230113-1","src":"Prüfung 13.1.2023 · Frage 1","sec":"2.6",
 "stem":"Sei $Y$ ein Vektorraum über dem Körper $\\Z_2$.",
 "s":[
  {"t":"Wenn $Y$ endlich ist, so ist die Zahl der Elemente von $Y$ nicht durch 3 teilbar.","a":1,"w":"Ein endlicher Vektorraum über $\\Z_2$ mit Dimension $n$ hat $2^n$ Elemente. In $2^n$ kommt nur der Primfaktor 2 vor, also ist die Zahl nie durch 3 teilbar."},
  {"t":"$Y$ ist immer endlich.","a":0,"w":"Nur der Körper ist endlich, die Dimension kann unendlich sein.\nGegenbeispiel: $(\\Z_2)^{\\N}$, der Raum aller Folgen aus Nullen und Einsen, hat unendlich viele Elemente."},
  {"t":"Wenn $Y$ endlich ist und mindestens 2 Elemente hat, so ist $|Y|$ durch 2 teilbar.","a":1,"w":"$|Y|=2^n$, und wegen $|Y|\\ge2$ ist $n\\ge1$. Damit steckt mindestens ein Faktor 2 in $|Y|$."}
 ]},
{"id":"p230113-4","src":"Prüfung 13.1.2023 · Frage 4","sec":"2.8",
 "stem":"Sei $V$ ein endlichdimensionaler Vektorraum mit $\\dim V\\ge2$, $U\\subseteq V$ ein nichttrivialer Unterraum, $T$ ein Komplement von $U$ und $S$ ein Komplement von $T$.",
 "s":[
  {"t":"$S=U$.","a":0,"w":"Komplemente sind nicht eindeutig. Ein Komplement des Komplements muss nicht der ursprüngliche Raum sein.\nGegenbeispiel: Im $\\R^2$ seien $U=[e_1]$ und $T=[e_2]$. Auch $S=[e_1+e_2]$ ist ein Komplement von $T$, aber $S\\ne U$."},
  {"t":"Die Dimension von $S\\cap U$ ist mindestens 1.","a":0,"w":"$S$ und $U$ können sich nur im Nullvektor treffen.\nGegenbeispiel: Im $\\R^2$ seien $U=[e_1]$, $T=[e_2]$ und $S=[e_1+e_2]$. Dann ist $S\\cap U=\\{0\\}$ mit Dimension 0."},
  {"t":"$S$ und $U$ sind als Vektorräume isomorph.","a":1,"w":"$U$ und $S$ sind beide Komplemente von $T$. Also ist $\\dim S=\\dim V-\\dim T=\\dim U$. Endlichdimensionale Räume mit gleicher Dimension über demselben Körper sind isomorph."}
 ]},
{"id":"p230113-6","src":"Prüfung 13.1.2023 · Frage 6","sec":"2.5",
 "stem":"Seien $U_1\\supseteq U_2\\supseteq \\dots$ Erzeugendensysteme von $V$ und $Q_1\\subseteq Q_2\\subseteq \\dots$ linear unabhängige Teilmengen von $V$.",
 "s":[
  {"t":"$\\bigcap_{j\\ge 1}U_j$ ist ein Erzeugendensystem von $V$.","a":0,"w":"Jedes einzelne $U_j$ kann noch groß genug sein, der unendliche Durchschnitt aber leer.\nGegenbeispiel: $V=\\R$ über $\\R$ und $U_j=(0,\\frac1j)$ als Menge von Zahlen. Schon eine einzige Zahl $\\ne0$ erzeugt $\\R$, also ist jedes $U_j$ ein Erzeugendensystem. Der Durchschnitt aller $U_j$ ist aber leer, und $[\\emptyset]=\\{0\\}$."},
  {"t":"$\\bigcup_{j\\ge 1}Q_j$ ist linear unabhängig.","a":1,"w":"Lineare Unabhängigkeit prüft man immer nur an endlich vielen Vektoren. Endlich viele Vektoren aus der Vereinigung liegen in endlich vielen $Q_j$. Weil die Mengen ineinander liegen, sind sie alle im größten davon enthalten, und dort sind sie linear unabhängig."},
  {"t":"Ist $Q_j\\ne Q_{j+1}$ für alle $j$, so ist $\\bigcup Q_j$ eine Basis von $V$.","a":0,"w":"Die Vereinigung ist linear unabhängig und unendlich. Das heißt aber nicht, dass sie $V$ erzeugt.\nGegenbeispiel: Sei $b_1,b_2,b_3,\\dots$ eine Basis von $V$ und $Q_j=\\{b_2,b_3,\\dots,b_{j+1}\\}$. Die $Q_j$ werden echt größer, aber die Vereinigung $\\{b_2,b_3,\\dots\\}$ erzeugt $b_1$ nicht.\nAchtung: Der offizielle Lösungsschlüssel dieser Prüfung sagt hier „wahr“. Das Gegenbeispiel zeigt, dass die Aussage so, wie sie dasteht, falsch ist."}
 ]},
{"id":"p230113-12","src":"Prüfung 13.1.2023 · Frage 12","sec":"2.8",
 "stem":"Sei $X$ ein endlichdimensionaler Vektorraum mit $\\dim X\\ge2$, und seien $U,V$ Unterräume von $X$.",
 "s":[
  {"t":"Haben $U$ und $V$ nur den Nullvektor gemeinsam, so existiert $T$, welches Komplement von $U$ und von $V$ ist.","a":0,"w":"Ein Komplement von $U$ hat Dimension $n-\\dim U$, eines von $V$ hat Dimension $n-\\dim V$. Bei verschiedenen Dimensionen kann kein $T$ beides sein.\nGegenbeispiel: $U=\\{0\\}$ und $V$ eine Gerade. Der Schnitt ist $\\{0\\}$. $T$ müsste gleichzeitig Dimension $n$ und $n-1$ haben."},
  {"t":"Existiert ein gemeinsames Komplement $T$, so haben $U$ und $V$ dieselbe Dimension.","a":1,"w":"$T$ ist Komplement von beiden, also ist $\\dim U=\\dim X-\\dim T$ und ebenso $\\dim V=\\dim X-\\dim T$."},
  {"t":"Haben $U$ und $V$ dieselbe Dimension, so existiert ein gemeinsames Komplement $T$.","a":1,"w":"Man baut $T$ Schritt für Schritt auf, beginnend mit $T=\\{0\\}$. Solange $U+T\\ne X$ ist, ist wegen der gleichen Dimension auch $V+T\\ne X$. Zwei echte Unterräume zusammen ergeben nie den ganzen Raum. Also gibt es ein $x$, das weder in $U+T$ noch in $V+T$ liegt. Dieses $x$ nimmt man zu $T$ dazu. Am Ende ist $T$ ein Komplement von beiden."}
 ]},
{"id":"p230113-13","src":"Prüfung 13.1.2023 · Frage 13","sec":"2.5",
 "stem":"Sei $n\\ge 2$ und $a$, $a_1$, …, $a_n\\in V$ verschieden.",
 "s":[
  {"t":"Ist $\\{a_1,\\dots,a_n\\}$ eine Basis, so ist $\\{a,a_2,\\dots,a_n\\}$ linear unabhängig.","a":0,"w":"Über $a$ weiß man nur, dass es von allen $a_i$ verschieden ist. Es kann trotzdem von $a_2,\\dots,a_n$ abhängen.\nGegenbeispiel: $V=\\R^2$ mit der Basis $a_1=e_1$, $a_2=e_2$ und $a=2e_2$. Dann ist $\\{a,a_2\\}=\\{2e_2,e_2\\}$ linear abhängig."},
  {"t":"Ist $\\{a_1,\\dots,a_n\\}$ Erzeugendensystem, so auch $\\{a,a_2,\\dots,a_n\\}$.","a":0,"w":"Nimmt man $a_1$ weg, muss $a$ diese Lücke füllen. Das tut ein beliebiges $a$ nicht.\nGegenbeispiel: $V=\\R^2$, $a_1=e_1$, $a_2=e_2$ und $a=2e_2$. Dann erzeugt $\\{2e_2,e_2\\}$ nur die $y$-Achse, $e_1$ fehlt."},
  {"t":"Ist $a=a_1+\\dots+a_n$ und $\\{a_1,\\dots,a_n\\}$ linear unabhängig, so ist auch $\\{a,a_2,\\dots,a_n\\}$ linear unabhängig.","a":1,"w":"Sei $\\lambda a+\\lambda_2a_2+\\dots+\\lambda_na_n=0$. Einsetzen von $a=a_1+\\dots+a_n$ gibt\n$\\lambda a_1+(\\lambda+\\lambda_2)a_2+\\dots+(\\lambda+\\lambda_n)a_n=0$.\nDie $a_i$ sind linear unabhängig, also ist $\\lambda=0$ und danach jedes $\\lambda_i=0$.\nMerke: Austauschlemma: Man darf $a_1$ durch $a$ ersetzen, wenn $a_1$ in der Darstellung von $a$ mit einem Koeffizienten $\\ne0$ vorkommt."}
 ]},
{"id":"p210209-1","src":"Prüfung 9.2.2021 · Frage 1","sec":"2.6",
 "stem":"Sei $S\\subseteq V\\setminus \\{0\\}$ eine Teilmenge mit $n\\ge 3$ Elementen.",
 "s":[
  {"t":"Wenn $\\dim [S]=n-1$, dann läßt sich mindestens einer der Vektoren aus $S$ als Linearkombination der übrigen darstellen.","a":1,"w":"Wären die $n$ Vektoren linear unabhängig, dann hätte $[S]$ die Dimension $n$. Die Dimension ist aber nur $n-1$, also sind sie linear abhängig. Es gibt eine Linearkombination gleich 0 mit einem Koeffizienten $\\ne0$. Nach diesem Vektor kann man auflösen, er ist also eine Linearkombination der übrigen."},
  {"t":"Wenn $\\dim [S]=n-1$, dann läßt sich jeder Vektor aus $S$ als Linearkombination der übrigen darstellen.","a":0,"w":"Linear abhängig heißt, dass sich mindestens ein Vektor durch die anderen ausdrücken lässt, nicht jeder.\nGegenbeispiel: $S=\\{e_1,e_2,2e_2\\}$ im $\\R^2$ mit $n=3$ und $\\dim[S]=2$. Für $2e_2$ geht es, aber $e_1$ ist keine Linearkombination von $e_2$ und $2e_2$."},
  {"t":"Wenn alle 3-elementigen Teilmengen von $S$ linear unabhängig sind, dann ist $S$ linear unabhängig.","a":0,"w":"Dass je drei Vektoren linear unabhängig sind, sagt nichts über alle zusammen.\nGegenbeispiel: Im $\\R^3$ sei $S=\\{e_1,\\ e_2,\\ e_3,\\ e_1+e_2+e_3\\}$. Je drei davon sind linear unabhängig, aber vier Vektoren im $\\R^3$ sind immer linear abhängig."}
 ]},
{"id":"p210209-2","src":"Prüfung 9.2.2021 · Frage 2","sec":"2.5",
 "stem":"Sei $(A_i)_{i\\in I}$ eine Kette von Teilmengen von $V$ (für alle $i$, $j$ gilt $A_i\\subseteq A_j$ oder umgekehrt).",
 "s":[
  {"t":"Sind alle $A_i$ linear unabhängig, so ist auch $\\bigcup A_i$ linear unabhängig.","a":1,"w":"Lineare Unabhängigkeit prüft man an endlich vielen Vektoren $v_1,\\dots,v_k$. Jeder liegt in irgendeinem $A_i$. In einer Kette sind diese endlich vielen Mengen ineinander enthalten, also liegen alle $v_j$ in der größten davon. Dort sind sie linear unabhängig."},
  {"t":"Sind alle $A_i$ Erzeugendensysteme, so auch $\\bigcap A_i$.","a":0,"w":"Der Durchschnitt einer unendlichen Kette kann leer sein, auch wenn jede einzelne Menge genügt.\nGegenbeispiel: $V=\\R$ und $A_j=(0,\\frac1j)$ für $j=1,2,\\dots$ Jede dieser Mengen enthält eine Zahl $\\ne0$ und erzeugt damit $\\R$. Der Durchschnitt ist leer und erzeugt nur $\\{0\\}$."},
  {"t":"Sind alle $A_i$ Basen, so ist auch $\\bigcap A_i$ eine Basis.","a":1,"w":"Liegt eine Basis $B$ in einer Basis $B'$, dann ist $B=B'$: Ein zusätzlicher Vektor in $B'$ wäre eine Linearkombination von $B$, und $B'$ wäre linear abhängig. In einer Kette sind je zwei Mengen vergleichbar, also sind alle $A_i$ gleich. Der Durchschnitt ist diese eine Basis."}
 ]},
{"id":"p210209-3","src":"Prüfung 9.2.2021 · Frage 3","sec":"2.8",
 "stem":"$V=$ Polynomfunktionen $\\R\\to \\R$ über $\\R$, $f_i\\colon x\\mapsto x^i$, $n\\ge$ 3. $U_1\\coloneqq$ Polynome vom Grad $\\le n$, $U_2\\coloneqq [V\\setminus U_1]$, $U_3\\coloneqq [\\{f_j\\mid j>n\\}]$.",
 "s":[
  {"t":"$U_2$ ist ein Komplement von $U_1$ in $V$.","a":0,"w":"Das Mengenkomplement ist etwas anderes als ein Vektorraum-Komplement. Tatsächlich ist hier $U_2=V$.\nGegenbeispiel: Das Polynom $1$ hat Grad $\\le n$, liegt aber trotzdem in $U_2$, denn $1=(1+f_{n+1})-f_{n+1}$, und beide Summanden haben Grad $n+1$. So geht es mit jedem $p\\in U_1$. Also ist $U_1\\cap U_2=U_1\\ne\\{0\\}$."},
  {"t":"$U_3$ ist ein Komplement von $U_1$ in $V$.","a":1,"w":"Die Potenzen $f_0,f_1,f_2,\\dots$ sind eine Basis von $V$. Davon ist $\\{f_0,\\dots,f_n\\}$ eine Basis von $U_1$ und der Rest $\\{f_j\\mid j>n\\}$ eine Basis von $U_3$. Teilt man eine Basis in zwei Teile, sind die beiden Hüllen komplementär."},
  {"t":"Es gibt ein Komplement $W$ von $U_1$ mit $W\\cap U_3=\\{0\\}$.","a":0,"w":"$W$ ist unendlichdimensional, und man braucht nur einen Vektor $\\ne0$, der auch in $U_3$ liegt.\nBetrachte $f:W\\to U_1$, die jedem $w=u_1+u_3$ (mit $u_1\\in U_1$, $u_3\\in U_3$) den Anteil $u_1$ zuordnet. $U_1$ hat nur Dimension $n+1$, $W$ aber unendliche. Also hat $f$ einen Kern $\\ne\\{0\\}$. Vektoren im Kern haben $u_1=0$ und liegen deshalb in $U_3$. Der Schnitt $W\\cap U_3$ ist also nie $\\{0\\}$."}
 ]},
{"id":"p210225-5","src":"Prüfung 25.2.2021 · Frage 5","sec":"2.6","off":0,
 "stem":"Sei $V$ zweidimensional über $K$. Gleichungen: $a+b=c$, $a+c=b$, $c+b=a$.",
 "s":[
  {"t":"Ist $\\ch K\\ne 2$, so existieren $a,b,c\\in V\\setminus \\{0\\}$, die alle drei Gleichungen erfüllen.","a":0,"w":"Setze die erste Gleichung in die zweite ein: $a+c=a+(a+b)=2a+b$, und das soll $b$ sein. Also ist $2a=0$. Ist die Charakteristik nicht 2, dann ist $2\\ne0$ invertierbar und es folgt $a=0$. Eine Lösung mit $a\\ne0$ gibt es daher nicht."},
  {"t":"Ist $\\ch K=2$, so existieren $a,b,c\\in V\\setminus \\{0\\}$, die alle drei erfüllen.","a":1,"w":"In Charakteristik 2 ist $2x=0$ für jeden Vektor. Weil $\\dim V=2$ ist, gibt es linear unabhängige $a,b$. Setze $c=a+b$, dann ist auch $c\\ne0$. Probe: $a+c=2a+b=b$ und $c+b=a+2b=a$. Alle drei Gleichungen gelten."},
  {"t":"Erfüllen $a,b,c\\in V\\setminus \\{0\\}$ alle drei Gleichungen, so gilt nicht $a=b=c$.","a":1,"w":"Angenommen $a=b=c$. Dann lautet die erste Gleichung $a+a=a$, also $a=0$. Das ist ausgeschlossen, weil $a\\in V\\setminus\\{0\\}$ ist."}
 ]},
{"id":"p210225-6","src":"Prüfung 25.2.2021 · Frage 6","sec":"2.6","off":0,
 "stem":"Sei $(A_i)_{i\\in I}$ eine Familie linear unabhängiger Teilmengen von $V$ mit: $\\forall i,j\\in I\\;\\allowbreak \\exists \\ell \\in I\\colon A_{\\ell}\\supseteq A_i\\cup A_j$.",
 "s":[
  {"t":"Es existieren $i$, $j$, sodass $A_j$ Nachfolger von $A_i$ ist ($A_i\\subsetneq A_j$, nichts dazwischen).","a":0,"w":"Die Voraussetzung erzwingt nicht, dass es überhaupt zwei verschiedene Mengen gibt.\nGegenbeispiel: Die Familie besteht nur aus einer Menge $A_1$. Die Bedingung ist mit $\\ell=1$ erfüllt, aber einen Nachfolger gibt es nicht."},
  {"t":"Es existiert ein maximales $A_i$.","a":0,"w":"Zu je zwei Mengen gibt es eine gemeinsame größere, aber das kann immer weitergehen.\nGegenbeispiel: In einem unendlichdimensionalen Raum mit linear unabhängigen $e_1,e_2,\\dots$ sei $A_n=\\{e_1,\\dots,e_n\\}$ für $n\\in\\N$. Jedes $A_n$ liegt echt in $A_{n+1}$, also ist keines maximal."},
  {"t":"Die Vereinigung aller $A_i$ ist linear unabhängig.","a":1,"w":"Man nimmt endlich viele Vektoren aus der Vereinigung. Jeder liegt in irgendeinem $A_i$. Wendet man die Voraussetzung mehrmals an, findet man ein $A_\\ell$, das alle diese endlich vielen Mengen enthält. In $A_\\ell$ liegen dann alle gewählten Vektoren, und dort sind sie linear unabhängig."}
 ]},
{"id":"p210225-7","src":"Prüfung 25.2.2021 · Frage 7","sec":"2.8","off":0,
 "stem":"Seien $U_1\\subsetneq V$, $U_2\\subsetneq V$ Unterräume mit $U_1+U_2=V$ und $\\dim (U_1\\cap U_2)=2$.",
 "s":[
  {"t":"Die Dimension von $V$ beträgt mindestens 4.","a":1,"w":"Wäre $U_1\\subseteq U_2$, dann wäre $U_2=U_1+U_2=V$, und das ist ausgeschlossen. Also ist $U_1\\cap U_2$ echt kleiner als $U_1$, und $\\dim U_1\\ge3$. Genauso ist $\\dim U_2\\ge3$. Die Dimensionsformel gibt $\\dim V=\\dim U_1+\\dim U_2-2\\ge4$."},
  {"t":"$U_1$ hat ein Komplement in $V$, das mit $U_2$ nur den Nullvektor gemeinsam hat.","a":0,"w":"Ein Komplement von $U_1$ hat eine feste Dimension und kann zu groß sein, um neben $U_2$ Platz zu haben.\nGegenbeispiel: $V=\\R^5$, $U_1=[e_1,e_2,e_3]$ und $U_2=[e_1,e_2,e_4,e_5]$. Die Summe ist $V$, der Schnitt $[e_1,e_2]$. Ein Komplement $W$ von $U_1$ hat Dimension 2. Aus $W\\cap U_2=\\{0\\}$ würde $\\dim(W+U_2)=2+4=6>5$ folgen."},
  {"t":"Die Dimension von $U_1$ beträgt mindestens 3.","a":1,"w":"$U_1$ enthält den zweidimensionalen Schnitt $U_1\\cap U_2$. Wäre $U_1$ gleich diesem Schnitt, dann wäre $U_1\\subseteq U_2$ und damit $U_2=U_1+U_2=V$. Das ist ausgeschlossen. Also ist $U_1$ echt größer und hat mindestens Dimension 3."}
 ]},
{"id":"p210225-11","src":"Prüfung 25.2.2021 · Frage 11","sec":"2.6","off":0,
 "stem":"Sei $V$ unendlichdimensional und $M\\subseteq V$ ein Erzeugendensystem.",
 "s":[
  {"t":"Es existiert genau eine Basis von $V$, welche in $M$ enthalten ist.","a":0,"w":"$M$ kann viel größer sein als nötig und mehrere Basen enthalten.\nGegenbeispiel: $M=V$. Dann liegt jede Basis von $V$ in $M$, und davon gibt es mehrere. Aus einer Basis $\\{b_1,b_2,\\dots\\}$ wird zum Beispiel eine andere, wenn man $b_1$ durch $b_1+b_2$ ersetzt."},
  {"t":"Es existieren zwei unendliche linear unabhängige Teilmengen von $M$ mit leerem Schnitt.","a":1,"w":"$M$ enthält eine Basis $B$, und $B$ ist unendlich, weil $V$ unendlichdimensional ist. Eine unendliche Menge kann man in zwei disjunkte unendliche Teile zerlegen. Beide sind als Teilmengen von $B$ linear unabhängig."},
  {"t":"Es existieren zwei verschiedene Basen von $V$ in $M$.","a":0,"w":"Es kann sein, dass $M$ keinen Spielraum lässt.\nGegenbeispiel: $M$ ist selbst eine Basis. Eine echte Teilmenge einer Basis erzeugt nicht mehr ganz $V$. Also ist $M$ die einzige Basis, die in $M$ liegt."}
 ]},
{"id":"p210225-13","src":"Prüfung 25.2.2021 · Frage 13","sec":"2.6","off":0,
 "stem":"Sei $V$ ein Vektorraum über $\\Z_3$.",
 "s":[
  {"t":"Hat $V$ eine 4-elementige linear unabhängige Teilmenge, so hat $V$ mindestens 82 Elemente.","a":0,"w":"Vier linear unabhängige Vektoren bedeuten $\\dim V\\ge4$, also mindestens $3^4=81$ Elemente. Das ist eines weniger als behauptet.\nGegenbeispiel: $V=(\\Z_3)^4$ hat genau 81 Elemente."},
  {"t":"Hat $V$ mindestens 10 Elemente, so hat $V$ mindestens 27 Elemente.","a":1,"w":"Ein endlicher Raum über $\\Z_3$ hat $3^k$ Elemente: 1, 3, 9, 27, 81 und so weiter. Mindestens 10 Elemente sind erst ab $3^3=27$ möglich. Ein unendlicher Raum hat ohnehin mehr."},
  {"t":"Ist $V$ unendlich, so hat $V$ eine unendliche linear unabhängige Teilmenge.","a":1,"w":"Wäre $\\dim V=n$ endlich, dann hätte $V$ nur $3^n$ Elemente. $V$ ist aber unendlich, also hat jede Basis unendlich viele Elemente. Sie ist die gesuchte Teilmenge."}
 ]},
{"id":"p190308-3","src":"Prüfung 8.3.2019 · Aufgabe 3","sec":"2.6","off":0,
 "stem":"Sei $X$ ein endlichdimensionaler Vektorraum über $\\Z_5$.",
 "s":[
  {"t":"$X$ besitzt eine endliche Anzahl von Elementen, welche ungerade ist.","a":1,"w":"Mit $\\dim X=n$ hat $X$ genau $5^n$ Elemente. Das ist endlich und als Produkt ungerader Zahlen ungerade. Auch $n=0$ passt: $5^0=1$."},
  {"t":"$X$ besitzt eine endliche Anzahl von Elementen, welche gerade ist.","a":0,"w":"$X$ hat $5^n$ Elemente, und ein Produkt ungerader Zahlen ist nie gerade."},
  {"t":"Ist $U$ ein Unterraum von $X$, so ist $X\\setminus U$ kein Unterraum von $X$.","a":1,"w":"$U$ enthält den Nullvektor, weil es ein Unterraum ist. Also fehlt $0$ in $X\\setminus U$. Eine Menge ohne Nullvektor ist kein Unterraum."}
 ]},
{"id":"p190308-6","src":"Prüfung 8.3.2019 · Aufgabe 6","sec":"2.8","off":0,
 "stem":"Sei $U$ ein Unterraum von $W$. Auf $W$ gelte $R(v,v')\\mathrel{:\\Leftrightarrow}v\\in [\\{v'\\}]+U$.",
 "s":[
  {"t":"$\\exists v\\in W\\;\\allowbreak \\forall v'\\in W\\;\\allowbreak (R(v,v'))$.","a":1,"w":"$v=0$ leistet das. $0$ liegt in jedem Unterraum $[\\{v'\\}]+U$, also gilt $R(0,v')$ für alle $v'\\in W$."},
  {"t":"$R$ ist eine Äquivalenzrelation.","a":0,"w":"Die Symmetrie fehlt.\nGegenbeispiel: Sei $U\\ne W$ und $v'\\in W\\setminus U$. $R(0,v')$ gilt, weil $0$ in jedem Unterraum liegt. $R(v',0)$ hieße $v'\\in[\\{0\\}]+U=U$, und das stimmt nicht."},
  {"t":"$R$ ist eine Halbordnung.","a":0,"w":"Die Antisymmetrie fehlt.\nGegenbeispiel: Über $\\R$ mit $v\\ne0$ ist $v\\in[\\{2v\\}]$ und $2v\\in[\\{v\\}]$. Also gilt $R(v,2v)$ und $R(2v,v)$, aber $v\\ne2v$."}
 ]},
{"id":"p190308-8","src":"Prüfung 8.3.2019 · Aufgabe 8","sec":"2.8","off":0,
 "stem":"Sei $R$ 3-dimensional, $c$, $d\\in R$ linear unabhängig, $U$ ein Komplement von $[\\{c\\}]$ und $V$ eines von $[\\{d\\}]$.",
 "s":[
  {"t":"$U$ enthält $d$.","a":0,"w":"Ein Komplement von $[\\{c\\}]$ ist eine Ebene, die $c$ nicht enthält. Über $d$ sagt das nichts.\nGegenbeispiel: Ergänze $c,d$ zu einer Basis $\\{c,d,e\\}$ und setze $U=[\\{c+d,\\,e\\}]$. Das ist ein Komplement von $[\\{c\\}]$. Läge $d$ in $U$, dann auch $c=(c+d)-d$, ein Widerspruch."},
  {"t":"$U\\cap V$ enthält $c$ oder $d$.","a":0,"w":"Weder $U$ noch $V$ muss einen der beiden Vektoren enthalten.\nGegenbeispiel: Sei $\\{c,d,e\\}$ eine Basis und $U=V=[\\{c+d,\\,e\\}]$. Das ist ein Komplement von $[\\{c\\}]$ und auch von $[\\{d\\}]$. Läge $c$ oder $d$ darin, dann wegen $c+d\\in U$ auch der jeweils andere, und das ist unmöglich."},
  {"t":"$U\\cap V$ ist ein Komplement von $[\\{c,d\\}]$.","a":0,"w":"Ein Komplement der Ebene $[\\{c,d\\}]$ hat Dimension $3-2=1$. Der Schnitt $U\\cap V$ kann aber größer sein.\nGegenbeispiel: Sei $\\{c,d,e\\}$ eine Basis und $U=V=[\\{c+d,\\,e\\}]$. Dann ist $U\\cap V=U$ mit Dimension 2."}
 ]},
{"id":"p190308-14","src":"Prüfung 8.3.2019 · Aufgabe 14","sec":"2.8","off":0,
 "stem":"Sei $R$ unendlichdimensional, $M\\subseteq R$ ein endlichdimensionaler Unterraum. $T\\coloneqq \\{S\\subseteq R\\mid S\\text{ ist Basis eines Komplements von }M\\}$, halbgeordnet durch $\\subseteq$.",
 "s":[
  {"t":"Die Halbordnung hat eine unendliche Kette.","a":0,"w":"Seien $S\\subseteq S'$ zwei Elemente von $T$. Beide sind Basen von Komplementen von $M$, und es ist $[S]\\subseteq[S']$.\nDiese Komplemente sind gleich: Schreibe $x\\in[S']$ als $x=s+m$ mit $s\\in[S]$, $m\\in M$. Dann liegt $m=x-s$ in $[S']\\cap M=\\{0\\}$, also $x=s\\in[S]$. Zwei ineinander enthaltene Basen desselben Raums sind gleich, also $S=S'$. Jede Kette in $T$ hat daher höchstens ein Element."},
  {"t":"$T$ enthält zwei verschiedene Elemente $S$, $S'$ mit $S\\subseteq S'$.","a":0,"w":"Aus $S\\subseteq S'$ folgt $[S]\\subseteq[S']$, und beide sind Komplemente von $M$. Liegt ein Komplement in einem anderen, dann sind sie gleich: Für $x\\in[S']$ schreibe $x=s+m$ mit $s\\in[S]$, $m\\in M$. Dann ist $m=x-s\\in[S']\\cap M=\\{0\\}$. Also sind $S\\subseteq S'$ Basen desselben Raums und daher gleich."},
  {"t":"$T$ ist unendlich.","a":1,"w":"$M$ hat ein Komplement $W$, und $W$ ist unendlichdimensional. $W$ hat unendlich viele Basen: Ist $b_1,b_2,\\dots$ Teil einer Basis, darf man $b_1$ durch $b_1+b_n$ für $n=2,3,\\dots$ ersetzen. Jede dieser Basen ist ein Element von $T$."}
 ]},
{"id":"p190503-1","src":"Prüfung 3.5.2019 · Aufgabe 1","sec":"2.6","off":0,
 "stem":"Sei $Y$ ein Vektorraum über einem Körper $K$.",
 "s":[
  {"t":"Ist $K$ endlich und $Y$ endlichdimensional, so ist $Y$ endlich mit ungerader Elementanzahl.","a":0,"w":"Endlich stimmt, aber die Anzahl $|K|^n$ kann gerade sein.\nGegenbeispiel: $K=\\Z_2$ und $Y=\\Z_2$ mit Dimension 1. Dann hat $Y$ genau 2 Elemente."},
  {"t":"Hat $Y$ endliche Dimension, so ist $Y$ endlich.","a":0,"w":"Endliche Dimension heißt nur, dass eine Basis endlich ist. Ist der Körper unendlich, hat der Raum trotzdem unendlich viele Elemente.\nGegenbeispiel: $Y=\\R$ über $\\R$ hat Dimension 1."},
  {"t":"Hat $K$ Charakteristik 0 und $Y$ mindestens 2 Elemente, so ist $Y$ unendlich.","a":1,"w":"Es gibt ein $y\\ne0$ in $Y$. In Charakteristik 0 ist $K$ unendlich, und die Vielfachen $\\lambda y$ sind für verschiedene $\\lambda$ verschieden. Also hat $Y$ unendlich viele Elemente."}
 ]},
{"id":"p190503-12","src":"Prüfung 3.5.2019 · Aufgabe 12","sec":"2.8","off":0,
 "stem":"Sei $U\\subseteq Z$ ein Unterraum mit Basis $B$, $C$ eine Basis eines Komplements von $U$ in $Z$, $b\\in B$, $c\\in C$.",
 "s":[
  {"t":"$(C\\setminus \\{c\\})\\cup \\{b+c\\}$ ist linear unabhängig.","a":1,"w":"$B\\cup C$ ist eine Basis von $Z$. Sei $\\mu(b+c)+\\sum\\lambda_ic_i=0$ mit $c_i\\in C\\setminus\\{c\\}$. Vor $b$ steht der Koeffizient $\\mu$, also ist $\\mu=0$. Danach bleibt eine Linearkombination von Vektoren aus $C$, also sind auch alle $\\lambda_i=0$."},
  {"t":"$U\\cap [(C\\setminus \\{c\\})\\cup \\{b+c\\}]$ hat Dimension mindestens 1.","a":0,"w":"Der neue Raum $W'$ ist wieder ein Komplement von $U$. Ein Vektor in $W'$ hat die Form $\\mu(b+c)+\\sum\\lambda_ic_i$ mit $c_i\\in C\\setminus\\{c\\}$. Liegt er in $U$, dann müssen alle Koeffizienten vor Vektoren aus $C$ gleich 0 sein, also $\\mu=0$ und $\\lambda_i=0$. Also ist $U\\cap W'=\\{0\\}$ immer nulldimensional."},
  {"t":"$U+[(C\\setminus \\{c\\})\\cup \\{b+c\\}]=Z$.","a":1,"w":"Die Summe enthält $U$ und damit ganz $B$, außerdem $C\\setminus\\{c\\}$. Es fehlt nur noch $c$, und das ist $(b+c)-b$ mit $b\\in U$. Alle Vektoren der Basis $B\\cup C$ sind also erreichbar, die Summe ist $Z$."}
 ]},
{"id":"p191011-2","src":"Prüfung 11.10.2019 · Aufgabe 2","sec":"2.6","off":0,
 "stem":"Sei $Y$ ein Vektorraum über einem Körper $K$.",
 "s":[
  {"t":"Ist $K$ endlich und $\\dim Y\\ge 1$ endlich, so ist $Y$ endlich mit gerader Elementanzahl.","a":0,"w":"Endlich stimmt, aber die Anzahl $|K|^n$ kann ungerade sein.\nGegenbeispiel: $K=\\Z_3$ und $Y=\\Z_3$ mit Dimension 1. Dann hat $Y$ genau 3 Elemente."},
  {"t":"Ist $Y$ unendlich, so hat $Y$ unendliche Dimension.","a":0,"w":"Unendlich viele Elemente und unendliche Dimension sind zwei verschiedene Dinge.\nGegenbeispiel: $Y=\\R$ über $\\R$ ist unendlich, hat aber nur Dimension 1. Die Umkehrung stimmt: Unendliche Dimension bedeutet unendlich viele Elemente."},
  {"t":"Hat $K$ Charakteristik 0 und $Y$ mindestens 2 Elemente, so ist $Y$ unendlich.","a":1,"w":"Es gibt ein $y\\ne0$ in $Y$. In Charakteristik 0 ist $K$ unendlich, und die Vielfachen $\\lambda y$ sind für verschiedene $\\lambda$ verschieden. Also hat $Y$ unendlich viele Elemente."}
 ]},
{"id":"p191011-3","src":"Prüfung 11.10.2019 · Aufgabe 3","sec":"2.8","off":0,
 "stem":"Sei $X$ ein endlichdimensionaler Vektorraum über $\\Z_7$.",
 "s":[
  {"t":"$X$ besitzt eine endliche, ungerade Anzahl von Elementen.","a":1,"w":"Mit $\\dim X=n$ hat $X$ genau $7^n$ Elemente. Das ist endlich und als Produkt ungerader Zahlen ungerade."},
  {"t":"$X$ besitzt eine endliche, gerade Anzahl von Elementen.","a":0,"w":"$X$ hat $7^n$ Elemente, und ein Produkt ungerader Zahlen ist nie gerade."},
  {"t":"$X$ ist die direkte Summe zweier Unterräume ungerader Dimension.","a":0,"w":"Bei einer direkten Summe addieren sich die Dimensionen, und ungerade plus ungerade ist gerade. $\\dim X$ müsste also gerade sein.\nGegenbeispiel: $X=\\Z_7$ mit Dimension 1."}
 ]},
{"id":"p191011-7","src":"Prüfung 11.10.2019 · Aufgabe 7","sec":"2.6","off":0,
 "stem":"Sei $V$ unendlichdimensional, $B$ eine Basis, $C$ endlich und linear unabhängig. $S\\coloneqq \\{B'\\subseteq B\\mid C\\cup B'\\text{ linear unabhängig}\\}$, geordnet durch $\\subseteq$.",
 "s":[
  {"t":"$S$ enthält eine endliche und eine unendliche Menge.","a":1,"w":"Endlich: $\\emptyset\\in S$, denn $C\\cup\\emptyset=C$ ist linear unabhängig.\nUnendlich: Die endlich vielen Vektoren aus $C$ benutzen nur endlich viele Basisvektoren, nenne sie $B_0$. Dann ist $B\\setminus B_0$ unendlich, und $C\\cup(B\\setminus B_0)$ ist linear unabhängig, weil $C$ in $[B_0]$ liegt."},
  {"t":"$S$ enthält ein maximales Element.","a":1,"w":"Man wendet das Lemma von Zorn an. $S$ ist nicht leer, denn $\\emptyset\\in S$. Die Vereinigung einer Kette in $S$ liegt wieder in $S$, weil man lineare Unabhängigkeit nur an endlich vielen Vektoren prüft. Also hat jede Kette eine obere Schranke, und es gibt ein maximales Element."},
  {"t":"Enthält $S$ ein maximales Element $B'$, so ist $B'$ eine Basis von $V$.","a":0,"w":"Es fehlen noch die Vektoren aus $C$.\nGegenbeispiel: Sei $C\\ne\\emptyset$ und $c\\in C$. Weil $C\\cup B'$ linear unabhängig ist, liegt $c$ nicht in $[B']$. Also erzeugt $B'$ nicht ganz $V$. Eine Basis ist erst $B'\\cup C$."}
 ]},
{"id":"p191011-8","src":"Prüfung 11.10.2019 · Aufgabe 8","sec":"2.6","off":0,
 "stem":"Sei $U\\subseteq Z$ ein Unterraum mit Basis $B$, $b\\in B$ und $c\\in Z\\setminus U$.",
 "s":[
  {"t":"$(B\\setminus \\{b\\})\\cup \\{b+c\\}$ ist linear unabhängig.","a":1,"w":"$B\\setminus\\{b\\}$ ist linear unabhängig. Wäre die Menge mit $b+c$ linear abhängig, dann müsste $b+c$ in $[B\\setminus\\{b\\}]\\subseteq U$ liegen. Dann wäre auch $c=(b+c)-b\\in U$. Das widerspricht $c\\notin U$."},
  {"t":"$U\\cap [(B\\setminus \\{b\\})\\cup \\{b+c\\}]$ hat Dimension mindestens 1.","a":0,"w":"Die Hülle kann $U$ auch nur im Nullvektor treffen.\nGegenbeispiel: Sei $Z=\\R^2$, $U=[e_1]$, $B=\\{e_1\\}$, $b=e_1$ und $c=e_2$. Dann ist die neue Menge $\\{e_1+e_2\\}$, und $[e_1+e_2]\\cap[e_1]=\\{0\\}$ hat Dimension 0."},
  {"t":"$[(B\\setminus \\{b\\})\\cup \\{b+c\\}]$ ist nicht in $U$ enthalten.","a":1,"w":"Der Vektor $b+c$ liegt in dieser Hülle. In $U$ liegt er nicht, denn sonst wäre $c=(b+c)-b$ ebenfalls in $U$. Also ist die Hülle nicht in $U$ enthalten."}
 ]},
{"id":"p191011-15","src":"Prüfung 11.10.2019 · Aufgabe 15","sec":"2.5","off":0,
 "stem":"Seien $b_1$, $b_2$, … verschiedene Vektoren, die eine Basis von $V$ bilden, $c_i\\coloneqq b_{i+1}+b_i\\;\\allowbreak (i\\ge 1)$.",
 "s":[
  {"t":"$\\{c_1,c_2,\\dots \\}$ ist linear unabhängig.","a":1,"w":"Angenommen, $\\sum\\lambda_jc_j=0$ und $i$ ist der kleinste Index mit $\\lambda_i\\ne0$. Der Vektor $b_i$ kommt nur in $c_{i-1}$ und $c_i$ vor, und $c_{i-1}$ hat Koeffizient 0. Vor $b_i$ steht also genau $\\lambda_i\\ne0$. Das widerspricht der linearen Unabhängigkeit der $b_j$."},
  {"t":"$\\{c_1,c_2,\\dots \\}$ ist ein Erzeugendensystem von $V$.","a":0,"w":"Man zeigt, dass $b_1$ nicht erreichbar ist, mit einer Linearform, die auf allen $c_i$ verschwindet.\nGegenbeispiel: Setze $\\varphi(b_i)=(-1)^i$. Dann ist $\\varphi(c_i)=\\varphi(b_{i+1})+\\varphi(b_i)=0$ für alle $i$, also ist $\\varphi$ auf der ganzen Hülle der $c_i$ null. Aber $\\varphi(b_1)=-1\\ne0$, also liegt $b_1$ nicht in der Hülle."},
  {"t":"$\\{b_1\\}\\cup \\{c_1,c_2,\\dots \\}$ ist ein Erzeugendensystem von $V$.","a":1,"w":"Mit $b_1$ kann man starten: $b_2=c_1-b_1$, dann $b_3=c_2-b_2$, und allgemein $b_{i+1}=c_i-b_i$. Der Reihe nach liegt jedes $b_n$ in der Hülle, also ganz $V$."}
 ]},
{"id":"n2.2-1","src":"Neu · Vektorraumaxiome (vgl. A 2.2.1)","sec":"2.2",
 "stem":"Sei $V$ ein Vektorraum über $K$, $\\lambda \\in K$, $v\\in V$.",
 "s":[
  {"t":"$\\lambda \\cdot v=0\\Rightarrow \\lambda=0$ oder $v=0$.","a":1,"w":"Ist $\\lambda=0$, sind wir fertig. Ist $\\lambda\\ne0$, dann hat $\\lambda$ im Körper ein Inverses, und es folgt $v=1\\cdot v=\\lambda^{-1}(\\lambda v)=\\lambda^{-1}\\cdot0=0$. Einer der beiden Faktoren muss also 0 sein."},
  {"t":"$(-1)\\cdot v=-v$.","a":1,"w":"$-v$ ist der Vektor, der zu $v$ addiert $0$ ergibt. Genau das tut $(-1)v$:\n$v+(-1)v=1\\cdot v+(-1)\\cdot v=(1+(-1))v=0\\cdot v=0$."},
  {"t":"$\\R^2$ mit üblicher Addition und $\\lambda \\star (x,y)\\coloneqq (\\lambda x,\\,0)$ ist ein $\\R$-Vektorraum.","a":0,"w":"Das Axiom $1\\cdot v=v$ ist verletzt.\nGegenbeispiel: $1\\star(0,1)=(1\\cdot0,\\,0)=(0,0)\\ne(0,1)$. Die zweite Komponente geht verloren."}
 ]},
{"id":"n2.2-2","src":"Neu · Körpererweiterung (vgl. A 2.2.3)","sec":"2.2",
 "stem":"",
 "s":[
  {"t":"$\\C$ ist mit üblichen Operationen ein Vektorraum über $\\R$.","a":1,"w":"Komplexe Zahlen kann man addieren und mit reellen Zahlen multiplizieren, das Ergebnis ist wieder komplex. Die Vektorraumaxiome sind Spezialfälle der Rechenregeln im Körper $\\C$. Eine Basis ist $\\{1,i\\}$, denn jede komplexe Zahl ist eindeutig $a\\cdot1+b\\cdot i$ mit $a,b\\in\\R$. Die Dimension ist also 2."},
  {"t":"$\\R$ ist mit üblicher Multiplikation ein Vektorraum über $\\C$.","a":0,"w":"Ein $\\C$-Vektorraum muss unter Multiplikation mit allen komplexen Zahlen abgeschlossen sein.\nGegenbeispiel: $1\\in\\R$ und $i\\in\\C$, aber $i\\cdot1=i\\notin\\R$."},
  {"t":"Ist $K$ ein Unterkörper von $L$, so ist $L$ ein $K$-Vektorraum.","a":1,"w":"Die Addition nimmt man aus $L$. Als Skalarmultiplikation nimmt man die Multiplikation in $L$, wobei der Skalar aus $K\\subseteq L$ kommt. Assoziativität, Distributivität und $1\\cdot v=v$ gelten in $L$ ohnehin, also ist $L$ ein $K$-Vektorraum. Beispiele: $\\C$ über $\\R$, $\\R$ über $\\Q$."}
 ]},
{"id":"n2.3-1","src":"Neu · Unterräume des ℝ^3","sec":"2.3",
 "stem":"Betrachte Teilmengen des $\\R^3$.",
 "s":[
  {"t":"$\\{x\\mid x_1+x_2=0\\}$ ist ein Unterraum.","a":1,"w":"Der Nullvektor erfüllt $0+0=0$. Erfüllen $x$ und $y$ die Gleichung, dann ist $(x_1+y_1)+(x_2+y_2)=0+0=0$ und $\\lambda x_1+\\lambda x_2=\\lambda\\cdot0=0$. Summe und Vielfache bleiben also in der Menge.\nMerke: Lösungsmengen homogener linearer Gleichungen sind immer Unterräume."},
  {"t":"$\\{x\\mid x_1+x_2=1\\}$ ist ein Unterraum.","a":0,"w":"Jeder Unterraum enthält den Nullvektor. Hier ergibt $x=(0,0,0)$ aber $0+0=0\\ne1$. Die Menge ist eine verschobene Ebene, die nicht durch den Ursprung geht."},
  {"t":"$\\{x\\mid x_1\\cdot x_2=0\\}$ ist ein Unterraum.","a":0,"w":"Die Bedingung heißt $x_1=0$ oder $x_2=0$. Das ist eine Vereinigung von zwei Ebenen.\nGegenbeispiel: $e_1=(1,0,0)$ und $e_2=(0,1,0)$ liegen in der Menge. Für ihre Summe $(1,1,0)$ ist $x_1x_2=1\\ne0$. Die Menge ist nicht abgeschlossen unter $+$."}
 ]},
{"id":"n2.3-2","src":"Neu · Schnitt & Vereinigung","sec":"2.3",
 "stem":"Seien $U$, $W$ Unterräume von $V$.",
 "s":[
  {"t":"$U\\cap W$ ist ein Unterraum.","a":1,"w":"$0$ liegt in $U$ und in $W$. Liegen $u,v$ in beiden Unterräumen, dann liegen $u+v$ und $\\lambda u$ ebenfalls in beiden, also im Durchschnitt. Das gilt sogar für beliebig viele Unterräume."},
  {"t":"$U\\cup W$ ist ein Unterraum.","a":0,"w":"Addiert man einen Vektor aus $U$ und einen aus $W$, kann man beide Mengen verlassen.\nGegenbeispiel: Im $\\R^2$ seien $U$ die $x$-Achse und $W$ die $y$-Achse. $e_1+e_2=(1,1)$ liegt auf keiner der beiden Achsen."},
  {"t":"$U\\cup W$ ist genau dann ein Unterraum, wenn $U\\subseteq W$ oder $W\\subseteq U$.","a":1,"w":"Enthält einer der Unterräume den anderen, dann ist $U\\cup W$ einfach der größere, also ein Unterraum.\nUmgekehrt: Angenommen, es gibt $u\\in U\\setminus W$ und $w\\in W\\setminus U$. Läge $u+w$ in $U$, dann auch $w=(u+w)-u\\in U$. Läge $u+w$ in $W$, dann auch $u=(u+w)-w\\in W$. Beides ist ein Widerspruch, also liegt $u+w$ nicht in $U\\cup W$."}
 ]},
{"id":"n2.3-3","src":"Neu · Hülle","sec":"2.3",
 "stem":"Seien $S\\subseteq T\\subseteq V$.",
 "s":[
  {"t":"$[S]\\subseteq [T]$.","a":1,"w":"$[T]$ ist ein Unterraum, der $T$ enthält, also auch $S$. Die Hülle $[S]$ ist der kleinste Unterraum, der $S$ enthält, und liegt deshalb in $[T]$. Oder direkt: Jede Linearkombination von Vektoren aus $S$ ist auch eine von Vektoren aus $T$."},
  {"t":"$[S]=S$ genau dann, wenn $S$ ein Unterraum ist.","a":1,"w":"Ist $S$ ein Unterraum, dann ist $S$ selbst der kleinste Unterraum, der $S$ enthält, also $[S]=S$. Umgekehrt ist $[S]$ immer ein Unterraum. Gilt $[S]=S$, dann ist also auch $S$ einer."},
  {"t":"$[\\emptyset ]=\\emptyset$.","a":0,"w":"Eine Hülle ist immer ein Unterraum und enthält daher den Nullvektor. Der kleinste Unterraum überhaupt ist $\\{0\\}$, also $[\\emptyset]=\\{0\\}$. Das passt auch zur Vereinbarung, dass die leere Summe $0$ ist."}
 ]},
{"id":"n2.3-4","src":"Neu · Funktionenräume","sec":"2.3",
 "stem":"Betrachte Teilmengen des Vektorraums $\\R^{\\R}$ aller Funktionen $\\R\\to\\R$.",
 "s":[
  {"t":"Die stetigen Funktionen bilden einen Unterraum.","a":1,"w":"Die Nullfunktion ist stetig. Summen und Vielfache stetiger Funktionen sind wieder stetig, das weiß man aus der Analysis. Damit sind alle Unterraumbedingungen erfüllt."},
  {"t":"$\\{f\\mid f(0)=1\\}$ ist ein Unterraum.","a":0,"w":"Die Nullfunktion hat bei 0 den Wert 0, nicht 1. Sie fehlt also, und ohne Nullvektor gibt es keinen Unterraum. Auch die Summe geht schief: Aus $f(0)=g(0)=1$ folgt $(f+g)(0)=2$."},
  {"t":"$\\{f\\mid f(1)=0\\}$ ist ein Unterraum.","a":1,"w":"Die Nullfunktion erfüllt $f(1)=0$. Aus $f(1)=g(1)=0$ folgt $(f+g)(1)=0$ und $(\\lambda f)(1)=\\lambda\\cdot0=0$.\nMerke: Bedingungen der Form „Wert ist 0“ geben Unterräume, „Wert ist 1“ nicht."}
 ]},
{"id":"n2.4-1","src":"Neu · Lineare (Un)abhängigkeit","sec":"2.4",
 "stem":"Sei $V$ ein Vektorraum und $S\\subseteq V$.",
 "s":[
  {"t":"Jede Teilmenge einer linear unabhängigen Menge ist linear unabhängig.","a":1,"w":"Sei $T\\subseteq S$ und eine Linearkombination von Vektoren aus $T$ gleich 0. Dieselbe Gleichung ist auch eine Linearkombination von Vektoren aus $S$. Dort müssen alle Koeffizienten 0 sein, also auch in $T$."},
  {"t":"Jede Teilmenge einer linear abhängigen Menge ist linear abhängig.","a":0,"w":"Beim Verkleinern kann die Abhängigkeit verschwinden.\nGegenbeispiel: $\\{0\\}$ ist linear abhängig, weil $1\\cdot0=0$ gilt. Die Teilmenge $\\emptyset$ ist aber linear unabhängig. Oder: $\\{e_1,2e_1\\}$ ist linear abhängig, $\\{e_1\\}$ nicht."},
  {"t":"Enthält $S$ den Nullvektor, so ist $S$ linear abhängig.","a":1,"w":"$1\\cdot0=0$ ist eine Linearkombination, die 0 ergibt und den Koeffizienten $1\\ne0$ hat. So etwas darf es bei linearer Unabhängigkeit nicht geben."}
 ]},
{"id":"n2.4-2","src":"Neu · Paare","sec":"2.4",
 "stem":"Seien $v$, $w\\in V$ und $(v,w)$ linear unabhängig.",
 "s":[
  {"t":"$(v+w,\\,v-w)$ ist linear unabhängig.","a":0,"w":"Über $\\R$ wäre die Aussage richtig, aber der Körper ist nicht vorgegeben.\nGegenbeispiel: In Charakteristik 2, etwa über $\\Z_2$, ist $-1=1$ und deshalb $v-w=v+w$. Das Paar besteht dann zweimal aus demselben Vektor und ist linear abhängig.\nMerke: Steht kein Körper dabei, immer $\\Z_2$ probieren."},
  {"t":"$(v,\\,v+w)$ ist linear unabhängig.","a":1,"w":"$\\alpha v+\\beta(v+w)=(\\alpha+\\beta)\\,v+\\beta\\,w=0$. Weil $v,w$ linear unabhängig sind, folgt $\\beta=0$ und $\\alpha+\\beta=0$, also auch $\\alpha=0$. Das klappt in jedem Körper."},
  {"t":"$(v,\\,2v+w)$ ist linear unabhängig.","a":1,"w":"$\\alpha v+\\beta(2v+w)=(\\alpha+2\\beta)\\,v+\\beta\\,w=0$. Der Koeffizient von $w$ gibt $\\beta=0$, dann bleibt $\\alpha=0$. Das gilt auch in Charakteristik 2, dort ist $2v+w=w$."}
 ]},
{"id":"n2.4-3","src":"Neu · Funktionen","sec":"2.4",
 "stem":"$\\operatorname{Im}\\R$-Vektorraum $\\R^{\\R}$:",
 "s":[
  {"t":"$\\{\\sin,\\,\\cos \\}$ ist linear unabhängig.","a":1,"w":"Sei $\\alpha\\sin x+\\beta\\cos x=0$ für alle $x$. Setze passende Werte ein: $x=0$ gibt $\\beta=0$, und $x=\\frac\\pi2$ gibt $\\alpha=0$.\nMerke: Bei Funktionen muss die Gleichung für alle $x$ gelten. Durch Einsetzen geschickter $x$ bekommt man die Koeffizienten."},
  {"t":"$\\{1,\\,\\sin^2,\\,\\cos^2\\}$ ist linear unabhängig.","a":0,"w":"Für alle $x$ gilt $\\sin^2x+\\cos^2x=1$. Also ist $1\\cdot\\sin^2+1\\cdot\\cos^2-1\\cdot1$ die Nullfunktion. Das ist eine Linearkombination mit Koeffizienten $\\ne0$, die Menge ist daher linear abhängig."},
  {"t":"$\\{x\\mapsto e^x,\\,x\\mapsto e^{2x}\\}$ ist linear unabhängig.","a":1,"w":"Sei $\\alpha e^x+\\beta e^{2x}=0$ für alle $x$. Teilt man durch $e^x\\ne0$, bleibt $\\alpha+\\beta e^x=0$ für alle $x$. Bei $x=0$ heißt das $\\alpha+\\beta=0$, bei $x=1$ heißt es $\\alpha+\\beta e=0$. Die Differenz ist $\\beta(e-1)=0$, also $\\beta=0$ und $\\alpha=0$."}
 ]},
{"id":"n2.4-4","src":"Neu · Körperabhängigkeit","sec":"2.4",
 "stem":"Betrachte die Vektoren $u\\coloneqq (1,1,0)^T$, $v\\coloneqq (0,1,1)^T$, $w\\coloneqq (1,0,1)^T$.",
 "s":[
  {"t":"Über $\\Z_2$ ist $\\{u,v,w\\}$ linear unabhängig.","a":0,"w":"In $\\Z_2$ ist $1+1=0$. Darum ist $u+v+w=(1+0+1,\\;1+1+0,\\;0+1+1)^T=(0,0,0)^T$. Alle drei Koeffizienten sind $1\\ne0$, die Vektoren sind also linear abhängig."},
  {"t":"Über $\\R$ ist $\\{u,v,w\\}$ linear unabhängig.","a":1,"w":"$\\alpha u+\\beta v+\\gamma w=(\\alpha+\\gamma,\\;\\alpha+\\beta,\\;\\beta+\\gamma)^T=0$. Aus den ersten beiden Zeilen folgt $\\gamma=-\\alpha$ und $\\beta=-\\alpha$. Die dritte ergibt dann $-2\\alpha=0$, und weil in $\\R$ die 2 nicht null ist, sind alle Koeffizienten 0."},
  {"t":"Über $\\Z_2$ sind je zwei der drei Vektoren linear unabhängig.","a":1,"w":"Über $\\Z_2$ gibt es nur die Skalare 0 und 1. Zwei Vektoren $x,y$ sind daher nur dann linear abhängig, wenn $x=0$, $y=0$ oder $x+y=0$ ist, und $x+y=0$ heißt über $\\Z_2$ einfach $x=y$. Hier sind je zwei der Vektoren verschieden und keiner ist 0."}
 ]},
{"id":"n2.5-1","src":"Neu · Basen","sec":"2.5",
 "stem":"Sei $V$ ein Vektorraum über $K$.",
 "s":[
  {"t":"Jede linear unabhängige Teilmenge von $V$ lässt sich zu einer Basis ergänzen.","a":1,"w":"Das ist der Basisergänzungssatz. Man betrachtet alle linear unabhängigen Mengen, die die gegebene enthalten. Mit dem Lemma von Zorn gibt es darunter eine maximale. Eine maximal linear unabhängige Menge ist eine Basis: Könnte man einen Vektor nicht erzeugen, dürfte man ihn noch dazunehmen."},
  {"t":"Jedes Erzeugendensystem von $V$ enthält eine Basis.","a":1,"w":"Wähle im Erzeugendensystem $E$ eine maximal linear unabhängige Teilmenge $B$, die gibt es nach dem Lemma von Zorn. Jeder weitere Vektor aus $E$ ist dann eine Linearkombination von $B$. Also erzeugt $B$ alles, was $E$ erzeugt, und das ist $V$."},
  {"t":"Ist $K=\\Z_2$ und $\\dim V=1$, so hat $V$ genau eine Basis.","a":1,"w":"Über $\\Z_2$ hat ein eindimensionaler Raum genau $2^1=2$ Elemente: $V=\\{0,v\\}$. Eine Basis besteht aus einem Vektor $\\ne0$, und davon gibt es nur $v$. Über größeren Körpern wären auch die Vielfachen $\\lambda v$ Basen."}
 ]},
{"id":"n2.5-2","src":"Neu · Polynombasen (vgl. A 2.5.1)","sec":"2.5",
 "stem":"Sei $V$ der Vektorraum der Polynomfunktionen $\\R\\to\\R$.",
 "s":[
  {"t":"$\\{1,\\,x,\\,x^2,\\,x^3,\\dots\\}$ ist eine Basis von $V$.","a":1,"w":"Jedes Polynom ist eine Linearkombination $a_0+a_1x+\\dots+a_nx^n$, die Menge erzeugt also $V$. Sie ist linear unabhängig, weil ein Polynom über $\\R$ nur dann überall 0 ist, wenn alle Koeffizienten 0 sind. Sonst hätte es höchstens endlich viele Nullstellen."},
  {"t":"$\\{1,\\,x-1,\\,(x-1)^2,\\dots\\}$ ist eine Basis von $V$.","a":1,"w":"Setze $y=x-1$, also $x=y+1$. Jedes Polynom in $x$ wird durch Ausmultiplizieren zu einem Polynom in $y$, und zwar eindeutig. Damit ist $\\{1,y,y^2,\\dots\\}$ genauso eine Basis wie $\\{1,x,x^2,\\dots\\}$.\nMerke: Hat man zu jedem Grad $0,1,2,\\dots$ genau ein Polynom, ist das immer eine Basis."},
  {"t":"$\\{x,\\,x^2,\\,x^3,\\dots\\}$ ist eine Basis von $V$.","a":0,"w":"Alle diese Polynome haben bei $x=0$ den Wert 0. Dasselbe gilt für jede ihrer Linearkombinationen.\nGegenbeispiel: Das konstante Polynom 1 hat bei 0 den Wert 1 und ist deshalb nicht erreichbar."}
 ]},
{"id":"n2.5-3","src":"Neu · Neue Basen (vgl. A 2.5.3)","sec":"2.5",
 "stem":"Sei $(b_1,b_2,b_3)$ eine Basis von $V$ über einem beliebigen Körper $K$.",
 "s":[
  {"t":"$(b_1,\\;b_1+b_2,\\;b_1+b_2+b_3)$ ist immer eine Basis von $V$.","a":1,"w":"Man kommt von den neuen Vektoren $v_1,v_2,v_3$ zu den alten zurück: $b_1=v_1$, $b_2=v_2-v_1$, $b_3=v_3-v_2$. Also erzeugen sie ganz $V$. Drei Vektoren, die einen dreidimensionalen Raum erzeugen, sind eine Basis. Der Körper spielt keine Rolle."},
  {"t":"$(b_1-b_2,\\;b_2-b_3,\\;b_3-b_1)$ ist immer eine Basis von $V$.","a":0,"w":"Die Summe der drei Vektoren ist $(b_1-b_2)+(b_2-b_3)+(b_3-b_1)=0$. Das ist eine Linearkombination mit Koeffizienten 1, die 0 ergibt. Das Tripel ist also über jedem Körper linear abhängig."},
  {"t":"$(b_1+b_2,\\;b_2+b_3,\\;b_3+b_1)$ ist immer eine Basis von $V$.","a":0,"w":"Der Körper ist beliebig, und in Charakteristik 2 geht es schief.\nGegenbeispiel: Über $\\Z_2$ ist die Summe der drei Vektoren $2b_1+2b_2+2b_3=0$, sie sind also linear abhängig. Über $\\R$ wäre das Tripel tatsächlich eine Basis."}
 ]},
{"id":"n2.6-1","src":"Neu · Dimensionen","sec":"2.6",
 "stem":"",
 "s":[
  {"t":"$\\dim K^{m\\times n}=m\\cdot n$.","a":1,"w":"Die Matrizen $E_{ij}$ mit einer 1 an der Stelle $(i,j)$ und sonst Nullen bilden eine Basis: Jede Matrix ist eindeutig $\\sum a_{ij}E_{ij}$. Es gibt $m\\cdot n$ Stellen, also $m\\cdot n$ solche Matrizen."},
  {"t":"$\\C$ hat als $\\R$-Vektorraum Dimension 2.","a":1,"w":"Jede komplexe Zahl ist eindeutig $a\\cdot1+b\\cdot i$ mit reellen $a,b$. Also ist $\\{1,i\\}$ eine Basis über $\\R$. Über $\\C$ selbst wäre die Dimension dagegen 1."},
  {"t":"$\\R$ hat als $\\Q$-Vektorraum endliche Dimension.","a":0,"w":"Hätte $\\R$ über $\\Q$ die endliche Dimension $n$, dann wäre $\\R$ isomorph zu $\\Q^n$. $\\Q^n$ ist abzählbar, $\\R$ ist aber überabzählbar. Die Dimension ist daher unendlich."}
 ]},
{"id":"n2.6-2","src":"Neu · dim V = n","sec":"2.6",
 "stem":"Sei $\\dim V=n<\\infty$, $n\\ge 1$.",
 "s":[
  {"t":"Je $n+1$ Vektoren sind linear abhängig.","a":1,"w":"In einem $n$-dimensionalen Raum hat jede linear unabhängige Menge höchstens $n$ Elemente. $n+1$ Vektoren sind also zu viele und immer linear abhängig."},
  {"t":"Je $n$ linear unabhängige Vektoren bilden eine Basis.","a":1,"w":"Würden die $n$ Vektoren $V$ nicht erzeugen, könnte man einen weiteren Vektor dazunehmen und hätte $n+1$ linear unabhängige. Das ist in Dimension $n$ unmöglich. Also erzeugen sie $V$ und sind eine Basis."},
  {"t":"Jede Menge aus $n-1$ Vektoren ist linear unabhängig.","a":0,"w":"Eine kleine Anzahl allein garantiert keine lineare Unabhängigkeit.\nGegenbeispiel: Für $n=2$ ist $\\{0\\}$ eine Menge mit $n-1=1$ Vektor, und sie ist linear abhängig."}
 ]},
{"id":"n2.6-3","src":"Neu · Unterraumdimension","sec":"2.6",
 "stem":"Sei $U$ ein Unterraum von $V$.",
 "s":[
  {"t":"Ist $\\dim V=n$ endlich, so ist $\\dim U\\le n$.","a":1,"w":"Eine Basis von $U$ ist auch in $V$ linear unabhängig. In $V$ haben linear unabhängige Mengen höchstens $n$ Elemente. Also hat $U$ höchstens Dimension $n$."},
  {"t":"Ist $\\dim V$ endlich und $\\dim U=\\dim V$, so gilt $U=V$.","a":1,"w":"Eine Basis von $U$ besteht aus $\\dim V$ linear unabhängigen Vektoren. In einem Raum dieser Dimension sind sie automatisch eine Basis von $V$. Also ist $U=V$.\nMerke: In unendlicher Dimension ist das falsch."},
  {"t":"Ist $V$ unendlichdimensional und $U\\subsetneq V$, so ist $\\dim U$ endlich.","a":0,"w":"Ein echter Unterraum kann immer noch unendlichdimensional sein.\nGegenbeispiel: $V$ habe die Basis $b_1,b_2,b_3,\\dots$ und $U=[b_2,b_3,\\dots]$. Dann fehlt $b_1$ in $U$, aber $U$ hat selbst eine unendliche Basis."}
 ]},
{"id":"n2.6-4","src":"Neu · Endliche Körper (vgl. A 2.6.3)","sec":"2.6",
 "stem":"Sei $V$ ein $n$-dimensionaler Vektorraum über $\\mathrm{GF}(q)$, $n\\ge 1$.",
 "s":[
  {"t":"$|V|=n^q$.","a":0,"w":"Ein Vektor hat $n$ Koordinaten, und jede kann $q$ Werte annehmen. Das sind $q\\cdot q\\cdots q=q^n$ Vektoren. In der Aussage sind Basis und Exponent vertauscht.\nGegenbeispiel: Für $q=2$, $n=3$ ist $|V|=2^3=8$, nicht $3^2=9$."},
  {"t":"$V$ hat genau $(q^n-1)/(q-1)$ eindimensionale Unterräume.","a":1,"w":"Jeder Vektor $\\ne0$ erzeugt eine Gerade, davon gibt es $q^n-1$. Dabei zählt man jede Gerade mehrfach: Auf ihr liegen $q$ Vektoren, davon $q-1$ ungleich 0. Also gibt es $\\dfrac{q^n-1}{q-1}$ Geraden."},
  {"t":"Die Anzahl der geordneten Basen ist $(q^n-1)(q^n-q)\\cdots (q^n-q^{n-1})$.","a":1,"w":"Man wählt die Basisvektoren der Reihe nach. Der erste darf alles außer 0 sein, das sind $q^n-1$ Möglichkeiten. Der nächste darf nicht in der Hülle der bisherigen liegen. Hat man schon $k$ Vektoren, enthält diese Hülle $q^k$ Elemente, es bleiben $q^n-q^k$. Das Produkt für $k=0,\\dots,n-1$ ist die Formel."}
 ]},
{"id":"n2.7-1","src":"Neu · Rang","sec":"2.7",
 "stem":"Sei $A\\coloneqq \\m{1&2&3\\\\2&4&6\\\\1&0&1}\\in \\R^{3\\times 3}$.",
 "s":[
  {"t":"$A$ hat Rang 2.","a":1,"w":"Zeile 2 ist das Doppelte von Zeile 1 und bringt nichts Neues. Zeile 1 $=(1,2,3)$ und Zeile 3 $=(1,0,1)$ sind keine Vielfachen voneinander, also linear unabhängig. Es gibt genau zwei linear unabhängige Zeilen."},
  {"t":"Zeilenrang von $A=$ Spaltenrang von $A$.","a":1,"w":"Das ist ein allgemeiner Satz: Bei jeder Matrix ist die maximale Anzahl linear unabhängiger Zeilen gleich der maximalen Anzahl linear unabhängiger Spalten. Hier ist beides 2."},
  {"t":"Die Zeilen von $A$ sind linear unabhängig.","a":0,"w":"Zeile 2 ist $2\\cdot$ Zeile 1. Also ist $2\\cdot(1,2,3)-1\\cdot(2,4,6)+0\\cdot(1,0,1)=(0,0,0)$ eine Linearkombination, die 0 ergibt und nicht nur Nullen als Koeffizienten hat."}
 ]},
{"id":"n2.7-2","src":"Neu · Elementare Zeilenumformungen","sec":"2.7",
 "stem":"Sei $A\\in K^{m\\times n}$ und $A'$ entstehe aus $A$ durch eine elementare Zeilenumformung.",
 "s":[
  {"t":"$A$ und $A'$ haben denselben Zeilenraum.","a":1,"w":"Nach der Umformung ist jede neue Zeile eine Linearkombination der alten Zeilen. Der neue Zeilenraum liegt also im alten. Jede elementare Umformung lässt sich rückgängig machen, daher gilt auch die andere Richtung."},
  {"t":"$A$ und $A'$ haben denselben Rang.","a":1,"w":"Eine elementare Zeilenumformung ist umkehrbar und ändert den Zeilenraum nicht. Der Rang ist die Dimension des Zeilenraums und bleibt deshalb gleich. Darum darf man beim Bestimmen des Rangs umformen."},
  {"t":"$A$ und $A'$ haben denselben Spaltenraum.","a":0,"w":"Zeilenumformungen verändern die Spalten.\nGegenbeispiel: Vertauscht man die Zeilen von $\\m{1\\\\0}$, entsteht $\\m{0\\\\1}$. Der Spaltenraum war vorher $[e_1]$ und ist nachher $[e_2]$. Nur seine Dimension bleibt gleich."}
 ]},
{"id":"n2.8-1","src":"Neu · Dimensionssatz","sec":"2.8",
 "stem":"Seien $U$, $W$, $U_1$, $U_2$, $U_3$ endlichdimensionale Unterräume von $V$.",
 "s":[
  {"t":"$\\dim (U+W)=\\dim U+\\dim W-\\dim (U\\cap W)$.","a":1,"w":"Das ist die Dimensionsformel. Beweisidee: Ergänze eine Basis von $U\\cap W$ einmal zu einer Basis von $U$ und einmal zu einer von $W$. Alle Vektoren zusammen sind eine Basis von $U+W$. Zählt man $\\dim U+\\dim W$, hat man den Schnitt doppelt gezählt und muss ihn einmal abziehen."},
  {"t":"$U+W$ ist genau dann direkt, wenn $U\\cap W=\\{0\\}$.","a":1,"w":"Direkt heißt, dass die Darstellung $u+w$ eindeutig ist. Aus $u+w=u'+w'$ folgt $u-u'=w'-w$, und dieser Vektor liegt in $U\\cap W$. Ist der Schnitt $\\{0\\}$, folgt $u=u'$ und $w=w'$. Enthält er ein $x\\ne0$, hat die Null zwei Darstellungen: $0+0$ und $x+(-x)$."},
  {"t":"$U_1+U_2+U_3$ ist genau dann direkt, wenn alle paarweisen Schnitte $\\{0\\}$ sind.","a":0,"w":"Bei drei Summanden reichen die paarweisen Schnitte nicht.\nGegenbeispiel: Im $\\R^3$ die Geraden $[e_1]$, $[e_2]$ und $[e_1+e_2]$. Je zwei schneiden sich nur in 0, aber die dritte liegt in der Summe der ersten beiden. Zum Beispiel hat $e_1+e_2$ zwei verschiedene Darstellungen.\nMerke: Richtig ist: Jeder Summand schneidet die Summe der übrigen nur in 0."}
 ]},
{"id":"n2.8-2","src":"Neu · Gerade/ungerade (vgl. A 2.8.1)","sec":"2.8",
 "stem":"$\\operatorname{Im}\\R^{\\R}$ sei $U_1$ die Menge der geraden, $U_2$ die der ungeraden Funktionen.",
 "s":[
  {"t":"$U_1$ ist ein Unterraum.","a":1,"w":"Gerade heißt $f(-x)=f(x)$ für alle $x$. Die Nullfunktion ist gerade. Sind $f$ und $g$ gerade, dann ist $(f+g)(-x)=f(x)+g(x)$ und $(\\lambda f)(-x)=\\lambda f(x)$. Also bilden sie einen Unterraum."},
  {"t":"$\\R^{\\R}=U_1\\oplus U_2$.","a":1,"w":"Summe: Jede Funktion ist $f(x)=\\frac{f(x)+f(-x)}2+\\frac{f(x)-f(-x)}2$. Der erste Teil ist gerade, der zweite ungerade.\nSchnitt: Ist $f$ gerade und ungerade, dann ist $f(x)=f(-x)=-f(x)$, also $f(x)=0$ für alle $x$. Damit ist die Summe direkt."},
  {"t":"$x\\mapsto e^x$ liegt in $U_1\\cup U_2$.","a":0,"w":"Eine Funktion muss weder gerade noch ungerade sein.\nGegenbeispiel: Für $f(x)=e^x$ ist $f(-1)=\\frac1e$. Das ist weder $f(1)=e$ noch $-f(1)=-e$."}
 ]},
{"id":"n2.8-3","src":"Neu · Dimensionen von Schnitten (vgl. A 2.8.8)","sec":"2.8",
 "stem":"Sei $\\dim V=7$ und $U$, $T$ Unterräume mit $\\dim U=\\dim T=4$.",
 "s":[
  {"t":"$\\dim (U\\cap T)\\ge 1$.","a":1,"w":"Dimensionsformel: $\\dim(U\\cap T)=4+4-\\dim(U+T)$. Die Summe liegt in $V$ und hat höchstens Dimension 7. Also ist $\\dim(U\\cap T)\\ge8-7=1$."},
  {"t":"$U+T=V$.","a":0,"w":"Die Räume können sich stark überlappen.\nGegenbeispiel: $U=T$. Dann ist $U+T=U$ mit Dimension 4, nicht 7."},
  {"t":"$\\dim (U+T)\\in \\{4,\\,5,\\,6,\\,7\\}$.","a":1,"w":"$\\dim(U+T)=8-\\dim(U\\cap T)$. Der Schnitt liegt in $U$ und hat höchstens Dimension 4. Außerdem hat er mindestens Dimension $4+4-7=1$. Also liegt $\\dim(U+T)$ zwischen $8-4=4$ und $8-1=7$."}
 ]},
{"id":"n2.8-4","src":"Neu · Komplemente","sec":"2.8",
 "stem":"Sei $U$ ein Unterraum von $V$.",
 "s":[
  {"t":"$U$ besitzt ein Komplement in $V$.","a":1,"w":"Nimm eine Basis von $U$ und ergänze sie zu einer Basis von $V$. Die ergänzten Vektoren erzeugen ein Komplement. Das geht nach dem Basisergänzungssatz immer, auch in unendlicher Dimension."},
  {"t":"Das Komplement von $U$ ist eindeutig.","a":0,"w":"Meistens gibt es viele Komplemente.\nGegenbeispiel: Im $\\R^2$ sind $[e_2]$, $[e_1+e_2]$ und jede andere Gerade durch 0 außer $[e_1]$ ein Komplement von $[e_1]$."},
  {"t":"$U$ hat genau dann genau ein Komplement, wenn $U=\\{0\\}$ oder $U=V$.","a":1,"w":"Für $U=\\{0\\}$ ist nur $V$ ein Komplement, für $U=V$ nur $\\{0\\}$.\nSonst gibt es ein $u\\in U$ mit $u\\ne0$ und ein Komplement $W\\ne\\{0\\}$. Ersetzt man in einer Basis von $W$ einen Vektor $w$ durch $w+u$, entsteht wieder ein Komplement. Es ist ein anderes, denn sonst läge $u=(w+u)-w$ in $W$."}
 ]},
{"id":"n2.8-5","src":"Neu · ℂ zerlegen (vgl. A 2.8.12)","sec":"2.8",
 "stem":"$U_1\\coloneqq \\R\\subseteq \\C$ und $U_2\\coloneqq i\\R$.",
 "s":[
  {"t":"Über $\\R$ gilt $\\C=U_1\\oplus U_2$.","a":1,"w":"Jede komplexe Zahl ist $z=a+bi$ mit $a\\in\\R$ und $bi\\in i\\R$, also ist die Summe ganz $\\C$. Eine Zahl, die reell und rein imaginär ist, ist 0. Also ist die Summe direkt."},
  {"t":"Über $\\C$ ist $U_1$ ein Unterraum von $\\C$.","a":0,"w":"Über $\\C$ muss ein Unterraum auch unter Multiplikation mit $i$ abgeschlossen sein.\nGegenbeispiel: $1\\in\\R$, aber $i\\cdot1=i\\notin\\R$.\nMerke: Ob etwas ein Unterraum ist, hängt vom Skalarkörper ab."},
  {"t":"Über $\\Q$ sind $U_1$ und $U_2$ Unterräume von $\\C$.","a":1,"w":"Hier sind nur rationale Skalare erlaubt. Ein rationales Vielfaches einer reellen Zahl ist reell, ein rationales Vielfaches einer rein imaginären Zahl ist rein imaginär. Summen bleiben ebenfalls in der jeweiligen Menge, und 0 liegt in beiden."}
 ]},
{"id":"n2.8-6","src":"Neu · Hülle als Summe (vgl. A 2.8.14)","sec":"2.8",
 "stem":"Sei $(m_i)_{i\\in I}$ eine Familie in $V$.",
 "s":[
  {"t":"$[(m_i)_{i\\in I}]=\\sum_{i\\in I}[m_i]$.","a":1,"w":"Ein Element der Hülle ist eine endliche Summe $\\sum\\lambda_im_i$. Jeder Summand $\\lambda_im_i$ liegt in $[m_i]$, also liegt das Element in $\\sum[m_i]$. Umgekehrt ist jede endliche Summe von Vielfachen der $m_i$ eine Linearkombination."},
  {"t":"Ist $(m_i)$ linear unabhängig, so ist die Summe $\\sum [m_i]$ direkt.","a":1,"w":"Direkt heißt, dass die Summanden eindeutig bestimmt sind. Ist $\\sum\\lambda_im_i=\\sum\\mu_im_i$, dann folgt aus der linearen Unabhängigkeit $\\lambda_i=\\mu_i$ für alle $i$. Also sind auch die Summanden $\\lambda_im_i$ eindeutig."},
  {"t":"Ist die Summe $\\sum [m_i]$ direkt, so ist $(m_i)$ linear unabhängig.","a":0,"w":"Der Nullvektor stört die Direktheit nicht, macht die Familie aber linear abhängig.\nGegenbeispiel: $(m_1,m_2)=(e_1,0)$. Es ist $[0]=\\{0\\}$, also ist $[e_1]+\\{0\\}$ direkt. Eine Familie mit dem Nullvektor ist aber linear abhängig."}
 ]},
{"id":"n2-2.3-1","src":"Neu · Matrixräume","sec":"2.3",
 "stem":"Betrachte Teilmengen des Vektorraums $K^{n\\times n}$ mit $n\\ge2$.",
 "s":[
  {"t":"Die symmetrischen Matrizen $(A^T=A)$ bilden einen Unterraum.","a":1,"w":"Die Nullmatrix ist symmetrisch. Sind $A$ und $B$ symmetrisch, dann ist $(A+B)^T=A^T+B^T=A+B$ und $(\\lambda A)^T=\\lambda A^T=\\lambda A$. Summe und Vielfache sind also wieder symmetrisch.","h":"Ist Transponieren linear?"},
  {"t":"Die regulären Matrizen bilden einen Unterraum.","a":0,"w":"Die Nullmatrix ist nicht regulär, müsste in einem Unterraum aber enthalten sein. Auch die Summe geht schief: $E$ und $-E$ sind regulär, $E+(-E)=0$ ist es nicht.","h":"Enthält die Menge den Nullvektor?"},
  {"t":"Die Matrizen mit Spur 0 bilden einen Unterraum.","a":1,"w":"Die Spur ist die Summe der Diagonaleinträge. Sie ist linear: Die Spur von $A+B$ ist die Summe der Spuren, und bei $\\lambda A$ kommt der Faktor $\\lambda$ heraus. Die gesuchte Menge ist der Kern dieser linearen Abbildung, und Kerne sind Unterräume.","h":"Ist $A\\mapsto \\operatorname{Spur}(A)$ linear? Kerne sind Unterräume."}
 ]},
{"id":"n2-2.4-1","src":"Neu · Neue Tripel","sec":"2.4",
 "stem":"Seien $u$, $v$, $w$ linear unabhängige Vektoren in einem $\\R$-Vektorraum.",
 "s":[
  {"t":"$\\{u+v,\\,v+w,\\,w+u\\}$ ist linear unabhängig.","a":1,"w":"$\\alpha(u+v)+\\beta(v+w)+\\gamma(w+u)=(\\alpha+\\gamma)u+(\\alpha+\\beta)v+(\\beta+\\gamma)w=0$. Also müssen alle drei Klammern 0 sein. Aus den ersten beiden folgt $\\gamma=-\\alpha$ und $\\beta=-\\alpha$, die dritte ergibt $-2\\alpha=0$. In $\\R$ folgt $\\alpha=0$, also sind alle Koeffizienten 0.\nMerke: In Charakteristik 2 wäre es falsch, dort ist die Summe der drei Vektoren 0.","h":"Setze $\\alpha u'+\\beta v'+\\gamma w'=0$ an und vergleiche Koeffizienten von $u$, $v$, $w$."},
  {"t":"$\\{u-v,\\,v-w,\\,w-u\\}$ ist linear unabhängig.","a":0,"w":"Addiert man alle drei, hebt sich alles auf: $(u-v)+(v-w)+(w-u)=0$. Das ist eine Linearkombination mit den Koeffizienten $1,1,1$, die 0 ergibt.","h":"Addiere die drei Vektoren."},
  {"t":"$\\{u,\\,u+v,\\,u+v+w\\}$ ist linear unabhängig.","a":1,"w":"$\\alpha u+\\beta(u+v)+\\gamma(u+v+w)=(\\alpha+\\beta+\\gamma)u+(\\beta+\\gamma)v+\\gamma w=0$. Von hinten aufgelöst: $\\gamma=0$, dann $\\beta=0$, dann $\\alpha=0$.\nMerke: Kommt in jedem Schritt genau ein neuer Vektor dazu, bleibt die Familie linear unabhängig.","h":"Gestaffelte Gestalt?"}
 ]},
{"id":"n2-2.5-1","src":"Neu · Basis von ℝ^{2×2}","sec":"2.5",
 "stem":"$\\operatorname{Im}$ Vektorraum $\\R^{2\\times 2}$, $E_{ij}=$ Matrixeinheiten:",
 "s":[
  {"t":"$\\{E_{11},\\,E_{12},\\,E_{21},\\,E_{22}\\}$ ist eine Basis.","a":1,"w":"Jede Matrix $\\m{a&b\\\\c&d}$ lässt sich schreiben als $aE_{11}+bE_{12}+cE_{21}+dE_{22}$. Die Koeffizienten sind genau die Einträge, also eindeutig. Damit ist es eine Basis, und $\\dim\\R^{2\\times2}=4$.","h":"Lässt sich jede Matrix eindeutig damit schreiben?"},
  {"t":"Die symmetrischen $2\\times 2$-Matrizen bilden einen 3-dimensionalen Unterraum.","a":1,"w":"Symmetrisch heißt $\\m{a&b\\\\b&d}$, es gibt also drei freie Einträge. Es ist $\\m{a&b\\\\b&d}=aE_{11}+dE_{22}+b(E_{12}+E_{21})$, und diese drei Matrizen sind linear unabhängig. Die Dimension ist 3.","h":"Wie viele Einträge sind frei wählbar, wenn $a_{12}=a_{21}$?"},
  {"t":"$\\left\\{E,\\,\\m{0&1\\\\1&0},\\,\\m{1&0\\\\0&-1}\\right\\}$ ist eine Basis von $\\R^{2\\times 2}$.","a":0,"w":"$\\R^{2\\times2}$ hat Dimension 4, jede Basis hat also genau 4 Elemente. Drei Matrizen können den Raum nicht erzeugen. Zum Beispiel sind alle drei symmetrisch, also erreicht man nie eine nicht symmetrische Matrix.","h":"Wie groß ist $\\dim \\R^{2\\times 2}$?"}
 ]},
{"id":"n2-2.6-1","src":"Neu · Schnitt im ℝ^5","sec":"2.8",
 "stem":"Seien $U$, $W\\subseteq \\R^5$ Unterräume mit $\\dim U=\\dim W=3$.",
 "s":[
  {"t":"$U\\cap W\\ne \\{0\\}$.","a":1,"w":"Dimensionsformel: $\\dim(U\\cap W)=3+3-\\dim(U+W)\\ge6-5=1$. Zwei dreidimensionale Unterräume haben im $\\R^5$ also immer mindestens eine Gerade gemeinsam.","h":"Dimensionssatz: $\\dim (U+W)\\le 5$."},
  {"t":"$U+W=\\R^5$.","a":0,"w":"Die Dimensionen $3+3\\ge5$ würden reichen, aber die Räume können sich überlappen.\nGegenbeispiel: $U=W$. Dann ist $U+W=U$ mit Dimension 3.","h":"Muss $U\\ne W$ sein?"},
  {"t":"$\\dim (U\\cap W)\\le 3$.","a":1,"w":"$U\\cap W$ ist ein Unterraum von $U$ und kann nicht größer sein als $U$ selbst. Also ist die Dimension höchstens $\\dim U=3$.","h":"$U\\cap W$ ist Teilraum von $U$."}
 ]},
{"id":"n2-2.8-1","src":"Neu · Direkte Summe","sec":"2.8",
 "stem":"Sei $V=U\\oplus W$.",
 "s":[
  {"t":"Jedes $v\\in V$ hat eine eindeutige Darstellung $v=u+w$ mit $u\\in U$, $w\\in W$.","a":1,"w":"Eine Darstellung gibt es, weil $V=U+W$ ist. Sei $u+w=u'+w'$. Dann ist $u-u'=w'-w$ ein Vektor, der in $U$ und in $W$ liegt. Bei einer direkten Summe ist $U\\cap W=\\{0\\}$, also $u=u'$ und $w=w'$.","h":"Was bedeutet $U\\cap W=\\{0\\}$ für zwei Darstellungen?"},
  {"t":"Ist $V$ endlichdimensional, so gilt $\\dim V=\\dim U+\\dim W$.","a":1,"w":"Dimensionsformel: $\\dim V=\\dim U+\\dim W-\\dim(U\\cap W)$. Bei einer direkten Summe ist der Schnitt $\\{0\\}$ und hat Dimension 0.","h":"Dimensionssatz."},
  {"t":"Für jeden Unterraum $T$ gilt $T=(T\\cap U)\\oplus (T\\cap W)$.","a":0,"w":"Ein Unterraum kann schräg zu $U$ und $W$ liegen.\nGegenbeispiel: $\\R^2=[e_1]\\oplus[e_2]$ und $T=[e_1+e_2]$. $T$ schneidet beide Achsen nur in 0, rechts steht also $\\{0\\}$. Aber $T\\ne\\{0\\}$.","h":"Probier eine „schiefe“ Gerade im $\\R^2$."}
 ]},
{"id":"n2-2.7-1","src":"Neu · 3×4-Matrix","sec":"2.7",
 "stem":"Sei $A\\in K^{3\\times 4}$.",
 "s":[
  {"t":"$\\Rang A\\le 3$.","a":1,"w":"Der Rang ist die maximale Anzahl linear unabhängiger Zeilen. $A$ hat nur 3 Zeilen, also ist der Rang höchstens 3.","h":"Der Rang ist höchstens so groß wie die Anzahl der Zeilen und die der Spalten."},
  {"t":"Die Spalten von $A$ sind linear abhängig.","a":1,"w":"$A$ hat 4 Spalten, und jede ist ein Vektor im $K^3$. Mehr als 3 Vektoren sind im $K^3$ immer linear abhängig.","h":"Wie viele linear unabhängige Vektoren passen in den $K^3$?"},
  {"t":"Die Zeilen von $A$ sind linear unabhängig.","a":0,"w":"Über $A$ ist nichts bekannt außer der Größe.\nGegenbeispiel: Die Nullmatrix. Ihre Zeilen sind Nullvektoren und damit linear abhängig.","h":"Gilt das auch für die Nullmatrix?"}
 ]}
);
MC.push(
{"id":"m2.3-1","sec":"2.3","q":"Welche Teilmenge des $\\R^2$ ist ein Unterraum?","o":["$\\{(x,y)\\mid y=2x\\}$","$\\{(x,y)\\mid y=2x+1\\}$","$\\{(x,y)\\mid x\\ge 0\\}$","$\\{(x,y)\\mid xy=0\\}$"],"c":[0],"h":"0 enthalten? Abgeschlossen unter $+$ und Skalierung?","w":"$y=2x$ ist eine Gerade durch den Ursprung und unter Summen und Vielfachen abgeschlossen. Bei $y=2x+1$ fehlt der Nullvektor. Bei $x\\ge0$ liegt $(1,0)$ darin, aber $-1\\cdot(1,0)$ nicht. Bei $xy=0$ liegen $(1,0)$ und $(0,1)$ darin, ihre Summe $(1,1)$ aber nicht."},
{"id":"m2.3-2","sec":"2.3","q":"Welche Teilmengen von $\\R^{\\N}$ (reelle Folgen) sind Unterräume?","o":["Nullfolgen","konvergente Folgen","Folgen mit $a_0=1$","beschränkte Folgen"],"c":[0,1,3],"multi":1,"h":"Für jede Menge: Nullfolge drin? Summe zweier Elemente drin?","w":"Summen und Vielfache von Nullfolgen sind Nullfolgen, und genauso ist es bei konvergenten und bei beschränkten Folgen. Die Folge aus lauter Nullen liegt in allen drei Mengen. Bei $a_0=1$ fehlt sie, also ist das kein Unterraum."},
{"id":"m2.4-1","sec":"2.4","q":"Für welche $t\\in \\R$ sind $(1,t)^T$ und $(t,4)^T$ linear abhängig?","o":["nur $t=2$","nur $t=-2$","$t=2$ und $t=-2$","für kein $t$"],"c":[2],"h":"Zwei Vektoren im $\\R^2$: Determinante $=0$.","w":"Zwei Vektoren im $\\R^2$ sind genau dann linear abhängig, wenn die Determinante 0 ist: $\\det\\m{1&t\\\\t&4}=4-t^2=0$, also $t=\\pm2$. Probe: $(2,4)=2\\cdot(1,2)$ und $(-2,4)=-2\\cdot(1,-2)$."},
{"id":"m2.4-2","sec":"2.4","q":"Welche Menge in $(\\Z_2)^3$ ist linear unabhängig?","o":["$\\{(1,1,0),\\,(0,1,1),\\,(1,0,1)\\}$","$\\{(1,0,0),\\,(1,1,0),\\,(1,1,1)\\}$","$\\{(1,1,1),\\,(0,0,0)\\}$","$\\{(1,0,1),\\,(0,1,0),\\,(1,1,1)\\}$"],"c":[1],"h":"Über $\\Z_2$: Gibt es eine Teilsumme, die 0 ergibt?","w":"Bei $(1,0,0),(1,1,0),(1,1,1)$ kommt in jedem Schritt eine neue Komponente dazu, also sind sie linear unabhängig.\nDie anderen Mengen sind über $\\Z_2$ linear abhängig: $(1,1,0)+(0,1,1)+(1,0,1)=0$. Eine Menge mit dem Nullvektor ist immer linear abhängig. Und $(1,0,1)+(0,1,0)=(1,1,1)$."},
{"id":"m2.5-1","sec":"2.5","q":"Dimension der Polynomfunktionen $\\R\\to \\R$ vom Grad $\\le 4$?","o":["4","5","6","unendlich"],"c":[1],"h":"Nicht $x^0$ vergessen.","w":"Ein solches Polynom ist $a_0+a_1x+a_2x^2+a_3x^3+a_4x^4$ mit 5 freien Koeffizienten. Eine Basis ist $1,x,x^2,x^3,x^4$. Die Konstante zählt mit, deshalb 5 und nicht 4."},
{"id":"m2.5-2","sec":"2.5","q":"Wie viele verschiedene Basen (als Mengen) hat $(\\Z_2)^2$?","o":["1","2","3","6"],"c":[2],"h":"Liste die Vektoren $\\ne 0$ auf.","w":"In $(\\Z_2)^2$ gibt es drei Vektoren $\\ne0$: $(1,0),(0,1),(1,1)$. Über $\\Z_2$ sind zwei verschiedene Vektoren $\\ne0$ immer linear unabhängig, also bilden je zwei davon eine Basis. Zwei aus drei auswählen geht auf 3 Arten."},
{"id":"m2.6-1","sec":"2.6","q":"Wie viele Elemente hat ein 3-dimensionaler Vektorraum über $\\Z_3$?","o":["9","27","81","6"],"c":[1],"h":"$|V|=q^n$.","w":"Jeder Vektor hat 3 Koordinaten, und jede kann 3 Werte annehmen: $3^3=27$."},
{"id":"m2.6-2","sec":"2.6","q":"Wie viele 1-dimensionale Unterräume hat $(\\Z_2)^3$?","o":["3","6","7","8"],"c":[2],"h":"Jeder Vektor $\\ne 0$ erzeugt eine Gerade; wie viele Vektoren $\\ne 0$ liegen auf einer Geraden?","w":"Es gibt $2^3-1=7$ Vektoren $\\ne0$. Eine Gerade über $\\Z_2$ ist $\\{0,v\\}$ und enthält genau einen davon. Also gibt es 7 Geraden."},
{"id":"m2.6-3","sec":"2.6","q":"Welche Dimension hat $\\C^3$ als Vektorraum über $\\R$?","o":["3","6","9","unendlich"],"c":[1],"h":"$\\dim_{\\R}\\;\\allowbreak \\C=2$.","w":"Jede der 3 komplexen Koordinaten besteht aus Realteil und Imaginärteil, das sind 6 reelle Koordinaten. Eine Basis über $\\R$ ist $e_1,\\,ie_1,\\,e_2,\\,ie_2,\\,e_3,\\,ie_3$."},
{"id":"m2.6-4","sec":"2.6","q":"Dimension des Raums der symmetrischen $n\\times n$-Matrizen?","o":["$n$","$n^2$","$n(n+1)/2$","$n(n-1)/2$"],"c":[2],"h":"Wie viele Einträge sind frei, wenn $a_{ij}=a_{ji}$?","w":"Symmetrisch heißt $a_{ij}=a_{ji}$. Frei wählen darf man die $n$ Einträge auf der Diagonale und die $\\frac{n(n-1)}2$ darüber. Der Rest ist dann festgelegt. Zusammen sind das $\\frac{n(n+1)}2$. Für $n=2$ ergibt das 3."},
{"id":"m2.7-1","sec":"2.7","q":"Rang von $\\m{1&2&1\\\\2&4&2\\\\0&1&1}$ über $\\R$?","o":["0","1","2","3"],"c":[2],"h":"Gibt es Vielfache unter den Zeilen?","w":"Zeile 2 ist das Doppelte von Zeile 1 und bringt nichts Neues. Zeile 1 und Zeile 3 sind keine Vielfachen voneinander. Es gibt also genau zwei linear unabhängige Zeilen."},
{"id":"m2.7-2","sec":"2.7","q":"Rang von $\\m{1&1&0\\\\0&1&1\\\\1&0&1}$ über $\\Z_2$?","o":["0","1","2","3"],"c":[2],"h":"Addiere die ersten beiden Zeilen modulo 2.","w":"In $\\Z_2$ ist Zeile 1 plus Zeile 2 gleich $(1,2,1)=(1,0,1)$, also Zeile 3. Die ersten beiden Zeilen sind linear unabhängig, der Rang ist 2.\nMerke: Über $\\R$ wäre der Rang 3. Der Rang kann vom Körper abhängen."},
{"id":"m2.8-1","sec":"2.8","q":"$U$, $W\\subseteq \\R^6$ mit $\\dim U=3$, $\\dim W=$ 4. Welche Werte kann $\\dim (U\\cap W)$ annehmen?","o":["genau 1","1, 2 oder 3","0 bis 3","2 oder 3"],"c":[1],"h":"Dimensionssatz für die untere, $\\dim U$ für die obere Schranke.","w":"Die Dimensionsformel gibt $\\dim(U\\cap W)=3+4-\\dim(U+W)\\ge7-6=1$. Nach oben gilt $\\dim(U\\cap W)\\le\\dim U=3$. Alle Werte 1, 2, 3 kommen vor, je nachdem wie die Räume liegen."},
{"id":"m2.8-2","sec":"2.8","q":"Welcher Unterraum ist ein Komplement von $U=[(1,1,0)^T,\\,(0,1,1)^T]$ im $\\R^3$?","o":["$[(1,0,0)^T]$","$[(1,1,0)^T]$","$[(1,2,1)^T]$","$\\{0\\}$"],"c":[0],"h":"Komplement einer Ebene $=$ Gerade, die nicht in der Ebene liegt.","w":"$U$ ist eine Ebene, ein Komplement ist also eine Gerade, die nicht in $U$ liegt. Vektoren in $U$ haben die Form $(a,\\,a+b,\\,b)$, die mittlere Komponente ist die Summe der äußeren. Bei $(1,0,0)$ stimmt das nicht, bei $(1,1,0)$ und $(1,2,1)$ schon. $\\{0\\}$ ist zu klein."},
{"id":"m2.8-3","sec":"2.8","q":"Wann ist $U_1+U_2+U_3$ eine direkte Summe?","o":["$U_i\\cap$ (Summe der anderen beiden) $=\\{0\\}$ für alle $i$","alle paarweisen Schnitte sind $\\{0\\}$","$U_1\\cap U_2\\cap U_3=\\{0\\}$","$\\dim U_1+\\dim U_2+\\dim U_3=\\dim V$"],"c":[0],"h":"Überlege, wann die Darstellung $u_1+u_2+u_3$ eindeutig ist.","w":"Direkt heißt, dass die Darstellung $u_1+u_2+u_3$ eindeutig ist. Dafür muss jeder Raum die Summe der anderen beiden nur in 0 treffen.\nPaarweise Schnitte reichen nicht: Drei verschiedene Geraden in einer Ebene schneiden sich paarweise nur in 0, aber die dritte liegt in der Summe der ersten beiden."},
{"id":"m2-2.2-1","sec":"2.2","q":"Welche sind Vektorräume über $\\R$ (mit üblichen Operationen)?","o":["$\\R^{\\R}$ (punktweise)","$\\R^{2\\times 3}$","$\\{f\\colon \\R\\to \\R\\mid f(0)=1\\}$","$\\Q$"],"c":[0,1],"multi":1,"h":"Nullvektor? Abgeschlossen unter Multiplikation mit beliebigen reellen Zahlen?","w":"$\\R^\\R$ und $\\R^{2\\times3}$ sind mit Addition und Skalierung an jeder Stelle Vektorräume.\nBei $f(0)=1$ fehlt die Nullfunktion. $\\Q$ ist nicht abgeschlossen unter Multiplikation mit reellen Zahlen: $\\sqrt2\\cdot1\\notin\\Q$."},
{"id":"m2-2.2-2","sec":"2.2","q":"Welches Axiom verletzt $\\lambda \\star (x,y)\\coloneqq (\\lambda x,\\,0)$ auf $\\R^2$?","o":["$1\\cdot v=v$","$\\lambda (v+w)=\\lambda v+\\lambda w$","$(\\lambda \\mu)v=\\lambda (\\mu v)$","$(\\lambda+\\mu)v=\\lambda v+\\mu v$"],"c":[0],"h":"Setze $\\lambda=1$ ein.","w":"Mit $\\lambda=1$ ist $1\\star(0,1)=(0,0)\\ne(0,1)$. Die anderen drei Axiome gelten, weil in der ersten Komponente normal gerechnet wird und in der zweiten auf beiden Seiten 0 steht."},
{"id":"m2-2.3-1","sec":"2.3","q":"Welche Teilmengen des $\\R^3$ sind Unterräume?","o":["$\\{0\\}$","$\\{x\\mid x_1=x_2=x_3\\}$","$\\{x\\mid x_1+x_2+x_3=1\\}$","$\\{x\\mid x_1^2=x_2^2\\}$"],"c":[0,1],"multi":1,"h":"Homogene lineare Gleichungen $\\Rightarrow$ Unterraum.","w":"$\\{0\\}$ ist immer ein Unterraum. $x_1=x_2=x_3$ ist die Gerade $[(1,1,1)]$.\nBei „Summe gleich 1“ fehlt der Nullvektor. Bei $x_1^2=x_2^2$ liegen $(1,1,0)$ und $(1,-1,0)$ darin, ihre Summe $(2,0,0)$ aber nicht."},
{"id":"m2-2.3-2","sec":"2.3","q":"$[\\{(1,0,0),\\,(0,1,0)\\}]\\cap [(1,1,1)]=$ ?","o":["$\\{0\\}$","$[(1,1,0)]$","$\\R^3$","$[(1,1,1)]$"],"c":[0],"h":"Die Ebene ist $\\{x_3=0\\}$.","w":"Die erste Hülle ist die Ebene $x_3=0$. Ein Vektor $t\\,(1,1,1)$ hat dritte Komponente $t$ und liegt nur für $t=0$ in dieser Ebene. Der Schnitt ist also $\\{0\\}$."},
{"id":"m2-2.3-3","sec":"2.3","q":"Welche Teilmengen von $\\R^{2\\times 2}$ sind Unterräume?","o":["obere Dreiecksmatrizen","Matrizen mit $\\det=0$","Diagonalmatrizen","Matrizen mit $a_{11}=1$"],"c":[0,2],"multi":1,"h":"Summe zweier Elemente wieder drin?","w":"Obere Dreiecksmatrizen und Diagonalmatrizen behalten bei Summen und Vielfachen ihre Form.\nBei $\\det=0$ geht die Summe schief: $\\m{1&0\\\\0&0}+\\m{0&0\\\\0&1}=E$ hat Determinante 1. Bei $a_{11}=1$ fehlt die Nullmatrix."},
{"id":"m2-2.3-4","sec":"2.3","q":"Der kleinste Unterraum, der eine Menge $S$ enthält, heißt …","o":["Hülle $[S]$","Komplement von $S$","Basis von $S$","Annullator von $S$"],"c":[0],"h":"Alle Linearkombinationen von Elementen aus $S$.","w":"Die lineare Hülle $[S]$ besteht aus allen Linearkombinationen von Vektoren aus $S$. Jeder Unterraum, der $S$ enthält, muss auch diese Linearkombinationen enthalten. Also ist $[S]$ der kleinste."},
{"id":"m2-2.4-1","sec":"2.4","q":"Für welches $t$ sind $(1,2,3)$, $(0,1,t)$, $(1,3,4)$ linear abhängig?","o":["$t=1$","$t=0$","$t=-1$","für kein $t$"],"c":[0],"h":"Determinante $=0$ setzen, oder: $(1,3,4)-(1,2,3)=(0,1,1)$.","w":"Drei Vektoren im $\\R^3$ sind genau dann linear abhängig, wenn die Determinante 0 ist. Kürzer: $(1,3,4)-(1,2,3)=(0,1,1)$. Für $t=1$ ist das genau der mittlere Vektor. Die Determinante ist $1-t$, also ist es das einzige $t$."},
{"id":"m2-2.4-2","sec":"2.4","q":"Welche Mengen sind linear unabhängig im $\\R^2$?","o":["$\\{(1,0),\\,(1,1)\\}$","$\\{(1,2),\\,(2,4)\\}$","$\\{(0,0),\\,(1,0)\\}$","$\\{(1,0)\\}$"],"c":[0,3],"multi":1,"h":"Vielfache? Nullvektor?","w":"$(1,0)$ und $(1,1)$ sind keine Vielfachen voneinander. Ein einzelner Vektor $\\ne0$ ist immer linear unabhängig.\n$(2,4)$ ist $2\\cdot(1,2)$. Eine Menge mit dem Nullvektor ist immer linear abhängig."},
{"id":"m2-2.4-3","sec":"2.4","q":"Wie viele linear unabhängige Vektoren passen höchstens in $\\R^{2\\times 3}$?","o":["2","3","5","6"],"c":[3],"h":"Dimension $=$ Anzahl der Einträge.","w":"Eine $2\\times3$-Matrix hat 6 Einträge, der Raum hat also Dimension 6. In Dimension 6 sind höchstens 6 Vektoren linear unabhängig."},
{"id":"m2-2.4-4","sec":"2.4","q":"$v_1$, $v_2$, $v_3$ linear unabhängig (über $\\R$). Welche Familien sind auch linear unabhängig?","o":["$(v_1,\\,v_1+v_2,\\,v_1+v_2+v_3)$","$(v_1-v_2,\\,v_2-v_3,\\,v_3-v_1)$","$(v_1,\\,v_2)$","$(v_1,\\,2v_1,\\,v_3)$"],"c":[0,2],"multi":1,"h":"Teilfamilien linear unabhängiger Familien sind linear unabhängig.","w":"Bei $v_1,\\;v_1+v_2,\\;v_1+v_2+v_3$ kommt in jedem Schritt ein neuer Vektor dazu, das bleibt linear unabhängig. Teilfamilien wie $(v_1,v_2)$ sind es auch.\nDie drei Differenzen haben Summe 0. Und $2v_1$ ist ein Vielfaches von $v_1$."},
{"id":"m2-2.4-5","sec":"2.4","q":"Über $\\Z_3$: Sind $(1,1)$ und $(2,2)$ linear unabhängig?","o":["Nein, $(2,2)=2\\cdot (1,1)$","Ja","Nur über $\\R$ abhängig","Hängt von der Basis $ab$"],"c":[0],"h":"Ist einer ein Vielfaches des anderen?","w":"$(2,2)$ ist $2\\cdot(1,1)$, also sind die beiden Vektoren linear abhängig. Das gilt über jedem Körper."},
{"id":"m2-2.5-1","sec":"2.5","q":"Welche Menge ist eine Basis von $\\R^2$?","o":["$\\{(1,1),\\,(1,-1)\\}$","$\\{(1,1),\\,(2,2)\\}$","$\\{(1,0)\\}$","$\\{(1,0),\\,(0,1),\\,(1,1)\\}$"],"c":[0],"h":"Basis von $\\R^2=2$ linear unabhängige Vektoren.","w":"Der $\\R^2$ hat Dimension 2, eine Basis besteht also aus genau 2 linear unabhängigen Vektoren. $(1,1)$ und $(1,-1)$ sind keine Vielfachen voneinander.\n$(2,2)$ ist ein Vielfaches von $(1,1)$. Ein Vektor ist zu wenig, drei sind zu viel."},
{"id":"m2-2.5-2","sec":"2.5","q":"Koordinaten von $(3,1)$ bezüglich der Basis $((1,1),\\,(1,-1))$?","o":["$(2,1)$","$(1,2)$","$(3,1)$","$(4,2)$"],"c":[0],"h":"Ansatz $a(1,1)+b(1,-1)=(3,1)$.","w":"Ansatz: $a(1,1)+b(1,-1)=(a+b,\\;a-b)=(3,1)$. Addiert man $a+b=3$ und $a-b=1$, erhält man $2a=4$, also $a=2$ und $b=1$."},
{"id":"m2-2.5-3","sec":"2.5","q":"Welche Menge ist eine Basis der Polynomfunktionen vom Grad $\\le 2$?","o":["$\\{1,\\,x+1,\\,x^2+x\\}$","$\\{x,\\,x^2,\\,x^2+x\\}$","$\\{1,\\,x^2\\}$","$\\{1,\\,x,\\,x^2,\\,x^3\\}$"],"c":[0],"h":"Dimension 3 und unterschiedliche Grade.","w":"Der Raum hat Dimension 3. $1,\\;x+1,\\;x^2+x$ haben die Grade 0, 1 und 2, und Polynome mit lauter verschiedenen Graden sind linear unabhängig.\nIn $\\{x,\\,x^2,\\,x^2+x\\}$ ist das letzte Polynom die Summe der anderen. $\\{1,x^2\\}$ hat zu wenige Elemente, $\\{1,x,x^2,x^3\\}$ zu viele."},
{"id":"m2-2.5-4","sec":"2.5","q":"Was gilt in einem $n$-dimensionalen Raum?","o":["Jedes Erzeugendensystem hat $\\ge n$ Elemente","Jede linear unabhängige Menge hat $\\le n$ Elemente","Jede $n$-elementige Menge ist eine Basis","Jede Basis hat genau $n$ Elemente"],"c":[0,1,3],"multi":1,"h":"Erzeugendensystem enthält Basis, linear unabhängige Menge lässt sich ergänzen.","w":"Ein Erzeugendensystem enthält eine Basis, hat also mindestens $n$ Elemente. Eine linear unabhängige Menge lässt sich zu einer Basis ergänzen, hat also höchstens $n$.\nBeliebige $n$ Vektoren reichen nicht: $\\{e_1,2e_1\\}$ ist keine Basis des $\\R^2$."},
{"id":"m2-2.5-5","sec":"2.5","q":"$\\dim K^{m\\times n}=$ ?","o":["$m+n$","$m\\cdot n$","$\\max (m,n)$","$m^n$"],"c":[1],"h":"Jeder Eintrag ein Freiheitsgrad.","w":"Die Matrizen $E_{ij}$ mit einer 1 an der Stelle $(i,j)$ und sonst Nullen bilden eine Basis. Es gibt $m\\cdot n$ Stellen."},
{"id":"m2-2.6-1","sec":"2.6","q":"Wie viele Elemente hat ein 2-dimensionaler Unterraum von $(\\Z_5)^4$?","o":["10","20","25","625"],"c":[2],"h":"$|U|=q^{\\dim U}$.","w":"Ein zweidimensionaler Raum über $\\Z_5$ hat $5^2=25$ Elemente. In welchem größeren Raum er liegt, spielt keine Rolle."},
{"id":"m2-2.6-2","sec":"2.6","q":"Wie viele geordnete Basen hat $(\\Z_2)^2$?","o":["3","4","6","8"],"c":[2],"h":"Erster Vektor $\\ne 0$, zweiter nicht im Spann des ersten.","w":"Der erste Vektor darf alles außer 0 sein, das sind 3 Möglichkeiten. Der zweite darf nicht in $\\{0,v_1\\}$ liegen, das sind 2. Zusammen $3\\cdot2=6$. Ohne Reihenfolge wären es 3."},
{"id":"m2-2.6-3","sec":"2.6","q":"Dimension von $\\{x\\in \\R^4\\mid x_1+x_2=0,\\,x_3=0\\}$?","o":["1","2","3","4"],"c":[1],"h":"Freie Variablen zählen: $x_2$ und $x_4$.","w":"Es gibt 4 Unbekannte und 2 unabhängige Gleichungen, also ist die Dimension $4-2=2$. Eine Basis ist $(1,-1,0,0)$ und $(0,0,0,1)$."},
{"id":"m2-2.6-4","sec":"2.6","q":"Dimension von $\\C$ als Vektorraum über $\\C$?","o":["1","2","0","unendlich"],"c":[0],"h":"Welche Skalare sind erlaubt?","w":"Jede komplexe Zahl ist $z=z\\cdot1$, also ist $\\{1\\}$ schon eine Basis. Über $\\R$ wäre die Dimension 2, weil $i$ kein reelles Vielfaches von 1 ist."},
{"id":"m2-2.6-5","sec":"2.6","q":"Ein Vektorraum über $\\Z_2$ hat 32 Elemente. Seine Dimension?","o":["4","5","16","32"],"c":[1],"h":"$|V|=2^n$.","w":"Ein Raum der Dimension $n$ über $\\Z_2$ hat $2^n$ Elemente. $32=2^5$, also ist $n=5$."},
{"id":"m2-2.7-1","sec":"2.7","q":"Rang von $\\m{1&2\\\\2&4}$?","o":["0","1","2","4"],"c":[1],"h":"Sind die Zeilen Vielfache?","w":"Zeile 2 ist das Doppelte von Zeile 1. Es bleibt nur eine linear unabhängige Zeile, der Rang ist 1."},
{"id":"m2-2.7-2","sec":"2.7","q":"Welche sind elementare Zeilenumformungen?","o":["Zwei Zeilen vertauschen","Zeile mit $\\lambda \\ne 0$ multiplizieren","Vielfaches einer Zeile zu einer anderen addieren","Zeile mit 0 multiplizieren"],"c":[0,1,2],"multi":1,"h":"Elementare Umformungen müssen umkehrbar sein.","w":"Elementare Umformungen müssen sich rückgängig machen lassen. Das geht beim Vertauschen, beim Multiplizieren mit $\\lambda\\ne0$ und beim Addieren eines Vielfachen. Multipliziert man mit 0, ist die Zeile verloren und der Rang kann sinken."},
{"id":"m2-2.7-3","sec":"2.7","q":"Rang der Matrix, deren 9 Einträge alle 1 sind $(3\\times 3)$?","o":["0","1","2","3"],"c":[1],"h":"Wie viele verschiedene Zeilen gibt es?","w":"Alle drei Zeilen sind $(1,1,1)$. Es gibt also nur eine linear unabhängige Zeile, und der Rang ist 1."},
{"id":"m2-2.7-4","sec":"2.7","q":"Rang von $\\m{1&0&2\\\\0&1&3\\\\1&1&5}$?","o":["1","2","3","0"],"c":[1],"h":"Addiere die ersten beiden Zeilen.","w":"Zeile 1 plus Zeile 2 ist $(1,1,5)$, also Zeile 3. Die ersten beiden Zeilen sind keine Vielfachen voneinander, der Rang ist 2."},
{"id":"m2-2.8-1","sec":"2.8","q":"$\\dim U=2$, $\\dim W=3$ in $\\R^5$, $U\\cap W=\\{0\\}$. $\\dim (U+W)=$ ?","o":["5","6","3","1"],"c":[0],"h":"Dimensionssatz.","w":"Dimensionsformel: $\\dim(U+W)=2+3-\\dim(U\\cap W)=5-0=5$. Die Summe ist also der ganze $\\R^5$."},
{"id":"m2-2.8-2","sec":"2.8","q":"Welche Unterräume sind Komplemente von $[(1,0)]$ im $\\R^2$?","o":["$[(0,1)]$","$[(1,1)]$","$[(2,0)]$","$[(1,-1)]$"],"c":[0,1,3],"multi":1,"h":"Komplement einer Geraden in der Ebene: jede andere Gerade durch 0.","w":"Ein Komplement einer Geraden im $\\R^2$ ist jede andere Gerade durch 0. $[(2,0)]$ ist dieselbe Gerade wie $[(1,0)]$ und scheidet daher aus."},
{"id":"m2-2.8-3","sec":"2.8","q":"Wie viele Komplemente hat eine Gerade in $(\\Z_2)^2$?","o":["1","2","3","4"],"c":[1],"h":"Zähle die Geraden in $(\\Z_2)^2$.","w":"In $(\\Z_2)^2$ gibt es 3 Vektoren $\\ne0$ und damit 3 Geraden. Komplement einer Geraden ist jede andere Gerade, das sind 2."},
{"id":"m2-2.8-4","sec":"2.8","q":"Welche Komplemente hat $\\{0\\}$ in $V$?","o":["genau eines, nämlich $V$","keines","unendlich viele","genau zwei"],"c":[0],"h":"$\\{0\\}+W=W$.","w":"Für ein Komplement $W$ muss $\\{0\\}+W=V$ sein, also $W=V$. Der Schnitt $\\{0\\}\\cap V=\\{0\\}$ passt auch. Es gibt genau dieses eine."},
{"id":"m2-2.8-5","sec":"2.8","q":"$\\R^{\\R}=$ gerade $\\oplus$ ungerade Funktionen. Was ist der gerade Anteil von $e^x$?","o":["$\\cosh x=(e^x+e^{-x})/2$","$\\sinh x$","$e^{-x}$","1"],"c":[0],"h":"Bilde aus $f(x)$ und $f(-x)$ eine Funktion, die sich beim Vorzeichenwechsel nicht ändert.","w":"Der gerade Anteil einer Funktion ist $\\frac{f(x)+f(-x)}2$. Für $e^x$ ergibt das $\\frac{e^x+e^{-x}}2=\\cosh x$. Der ungerade Anteil ist $\\sinh x$."},
{"id":"m2-2.8-6","sec":"2.8","q":"$V=U\\oplus W$, $\\dim V=7$, $\\dim U=3$. $\\dim W=$ ?","o":["3","4","7","10"],"c":[1],"h":"$\\dim V=\\dim U+\\dim W$ bei direkter Summe.","w":"Bei einer direkten Summe addieren sich die Dimensionen: $7=3+\\dim W$, also $\\dim W=4$."},
{"id":"m2-2.8-7","sec":"2.8","q":"$U=[(1,0,0),\\,(0,1,0)]$, $W=[(0,1,0),\\,(0,0,1)]$ in $\\R^3$. Welche Aussagen stimmen?","o":["$U+W=\\R^3$","$U\\cap W=[(0,1,0)]$","Die Summe $U+W$ ist direkt","$\\dim (U\\cap W)=1$"],"c":[0,1,3],"multi":1,"h":"Bestimme zuerst $U\\cap W$.","w":"$U+W$ enthält $e_1,e_2,e_3$, ist also der ganze $\\R^3$. $U\\cap W$ ist $[(0,1,0)]$ mit Dimension 1. Weil der Schnitt nicht $\\{0\\}$ ist, ist die Summe nicht direkt."}
);
