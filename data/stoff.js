// Nachschlagen: b = Begriffe [Name, Bedeutung, Beispiel?], s = Sätze [Name, Text], f = typische Fehler [falsche Aussage, Gegenbeispiel]
const STOFF={
"1.1":{
 b:[
  ["Implikation $A\\Rightarrow B$","Nur falsch, wenn $A$ wahr und $B$ falsch ist. Ist $A$ falsch, ist sie automatisch wahr.","„Wenn $1=2$, dann ist $3=4$“ ist wahr."],
  ["Kontraposition","$\\lnot B\\Rightarrow\\lnot A$. Sie ist gleichwertig zu $A\\Rightarrow B$."],
  ["Tautologie","Eine Aussage, die für jede Belegung wahr ist.","$A\\lor\\lnot A$"]
 ],
 s:[
  ["Verneinen","$\\lnot(A\\Rightarrow B)$ ist $A\\land\\lnot B$. Weiter ist $\\lnot(A\\land B)$ dasselbe wie $\\lnot A\\lor\\lnot B$, und $\\lnot(A\\lor B)$ dasselbe wie $\\lnot A\\land\\lnot B$."],
  ["Quantoren verneinen","Jedes $\\forall$ wird zu $\\exists$ und umgekehrt, die Reihenfolge bleibt, die Aussage am Ende wird verneint."]
 ],
 f:[
  ["Aus $A\\Rightarrow B$ folgt die Umkehrung $B\\Rightarrow A$.","Aus $x=1$ folgt $x^2=1$, aber nicht umgekehrt."],
  ["$\\forall$ und $\\exists$ darf man vertauschen.","Zu jeder natürlichen Zahl gibt es eine größere, aber es gibt keine, die größer als alle ist."],
  ["Über der leeren Menge ist jede Aussage falsch.","„Für alle $x\\in\\emptyset$ gilt …“ ist immer wahr, „es gibt ein $x\\in\\emptyset$ …“ immer falsch."]
 ]},
"1.2":{
 b:[
  ["Teilmenge $A\\subseteq B$","Jedes Element von $A$ liegt auch in $B$. Gleichheit zeigt man mit $A\\subseteq B$ und $B\\subseteq A$."],
  ["Potenzmenge $2^M$","Die Menge aller Teilmengen von $M$. Bei $n$ Elementen sind das $2^n$.","$2^{\\{1,2\\}}=\\{\\emptyset,\\{1\\},\\{2\\},\\{1,2\\}\\}$"],
  ["Differenz $A\\setminus B$","Alle Elemente von $A$, die nicht in $B$ liegen."],
  ["Disjunkt","$A\\cap B=\\emptyset$, es gibt kein gemeinsames Element."]
 ],
 s:[
  ["Distributivgesetze","$A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$ und $A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$."],
  ["De Morgan","$A\\setminus(B\\cup C)=(A\\setminus B)\\cap(A\\setminus C)$ und $A\\setminus(B\\cap C)=(A\\setminus B)\\cup(A\\setminus C)$."]
 ],
 f:[
  ["Aus $A\\cup B=A\\cup C$ folgt $B=C$.","$A=B=\\{1\\}$, $C=\\emptyset$."],
  ["$\\in$ und $\\subseteq$ bedeuten dasselbe.","$\\{1\\}\\subseteq\\{1,2\\}$ stimmt, $\\{1\\}\\in\\{1,2\\}$ nicht."],
  ["$\\emptyset=\\{\\emptyset\\}$","Die zweite Menge hat ein Element, nämlich $\\emptyset$."]
 ]},
"1.3":{
 b:[
  ["Produktmenge $A\\times B$","Alle Paare $(a,b)$ mit $a\\in A$, $b\\in B$. Es ist $|A\\times B|=|A|\\cdot|B|$."],
  ["Relation","Eine Teilmenge $R\\subseteq A\\times B$. Jede Teilmenge ist erlaubt, auch die leere.","$\\le$ auf $\\N$"]
 ],
 s:[
  ["Leeres Produkt","$A\\times B=\\emptyset$ gilt genau dann, wenn $A$ oder $B$ leer ist."],
  ["Durchschnitt","$(A\\times B)\\cap(C\\times D)=(A\\cap C)\\times(B\\cap D)$. Für $\\cup$ gilt das nicht."]
 ],
 f:[
  ["$A\\times B=B\\times A$","$A=\\{1\\}$, $B=\\{2\\}$: Es ist $(1,2)\\ne(2,1)$."],
  ["Aus $A\\times B=A\\times C$ folgt $B=C$.","Falsch für $A=\\emptyset$, dann sind beide Seiten leer."]
 ]},
"1.4":{
 b:[
  ["Injektiv","Aus $f(x)=f(y)$ folgt $x=y$. Kein Wert wird doppelt getroffen.","$x\\mapsto2x$ auf $\\Z$"],
  ["Surjektiv","Jedes $b\\in B$ ist ein Bild. Das hängt von der Zielmenge ab.","$x\\mapsto x^3$ auf $\\R$"],
  ["Bijektiv","Injektiv und surjektiv. Dann gibt es die Umkehrabbildung."],
  ["Bild $f(M)$","Alle Werte $f(m)$ mit $m\\in M$.","Für $f(x)=x^2$ ist $f(\\{-1,1,2\\})=\\{1,4\\}$."],
  ["Urbild $f^{-1}(N)$","Alle $a$ mit $f(a)\\in N$. Das gibt es für jede Abbildung, auch wenn $f$ nicht bijektiv ist.","Für $f(x)=x^2$ ist $f^{-1}(\\{4\\})=\\{-2,2\\}$."]
 ],
 s:[
  ["Endliche Mengen","Sind $A$ und $B$ endlich mit gleich vielen Elementen, dann sind injektiv, surjektiv und bijektiv gleichwertig."],
  ["Urbild","Das Urbild verträgt sich mit $\\cap$, $\\cup$ und $\\setminus$."],
  ["Bild","$f(M_1\\cup M_2)=f(M_1)\\cup f(M_2)$, aber nur $f(M_1\\cap M_2)\\subseteq f(M_1)\\cap f(M_2)$. Gleichheit gilt für injektives $f$."]
 ],
 f:[
  ["$f(M_1\\cap M_2)=f(M_1)\\cap f(M_2)$","$f$ konstant, $M_1=\\{1\\}$, $M_2=\\{2\\}$: Links steht $\\emptyset$, rechts nicht."],
  ["Injektiv und surjektiv sind immer gleichwertig.","$n\\mapsto n+1$ auf $\\N$ ist injektiv, trifft aber die 0 nicht."]
 ]},
"1.5":{
 b:[
  ["Verkettung $g\\circ f$","$(g\\circ f)(x)=g(f(x))$: zuerst $f$, dann $g$."],
  ["Umkehrabbildung","$f^{-1}$ mit $f^{-1}\\circ f=\\id$ und $f\\circ f^{-1}=\\id$. Es gibt sie genau dann, wenn $f$ bijektiv ist."],
  ["Links- und Rechtsinverse","$g\\circ f=\\id$ gibt es genau für injektives $f$ (mit nichtleerer Startmenge), $f\\circ g=\\id$ genau für surjektives $f$."]
 ],
 s:[
  ["Vererbung","Sind $f$ und $g$ injektiv, dann auch $g\\circ f$. Für surjektiv gilt dasselbe."],
  ["Rückschluss","Ist $g\\circ f$ injektiv, dann ist $f$ injektiv. Ist $g\\circ f$ surjektiv, dann ist $g$ surjektiv."],
  ["Reihenfolge","$(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}$."]
 ],
 f:[
  ["Ist $g\\circ f$ bijektiv, dann sind $f$ und $g$ bijektiv.","$f\\colon\\{1\\}\\to\\{1,2\\}$ mit $f(1)=1$ und $g$ konstant 1. $g\\circ f$ ist die Identität, aber $f$ ist nicht surjektiv und $g$ nicht injektiv."]
 ]},
"1.6":{
 b:[
  ["Familie $(A_i)_{i\\in I}$","Eine Abbildung $i\\mapsto A_i$. Anders als in einer Menge darf derselbe Eintrag mehrfach vorkommen."],
  ["Vereinigung und Durchschnitt","$\\bigcup A_i$ enthält alles, was in mindestens einem $A_i$ liegt, $\\bigcap A_i$ alles, was in jedem $A_i$ liegt."]
 ],
 s:[
  ["De Morgan","$M\\setminus\\bigcup A_i=\\bigcap(M\\setminus A_i)$ und $M\\setminus\\bigcap A_i=\\bigcup(M\\setminus A_i)$."]
 ],
 f:[
  ["Sind alle $A_n$ nichtleer und wird die Folge kleiner, dann ist auch der Durchschnitt nichtleer.","$A_n=\\{n,n+1,\\dots\\}$ in $\\N$: Der Durchschnitt ist leer."]
 ]},
"1.7":{
 b:[
  ["Äquivalenzrelation","Reflexiv ($x\\sim x$), symmetrisch (aus $x\\sim y$ folgt $y\\sim x$) und transitiv (aus $x\\sim y$ und $y\\sim z$ folgt $x\\sim z$).","Gleicher Rest bei Division durch 3"],
  ["Äquivalenzklasse","$[x]$ enthält alle zu $x$ äquivalenten Elemente. Zwei Klassen sind gleich oder disjunkt."],
  ["Partition","Zerlegung in nichtleere, paarweise disjunkte Teilmengen, die zusammen alles ergeben.","$\\{\\{1,2\\},\\{3\\}\\}$"]
 ],
 s:[
  ["Klassen und Partitionen","Jede Äquivalenzrelation gehört zu genau einer Partition und umgekehrt."],
  ["Relation aus einer Abbildung","$x\\sim y$ genau dann, wenn $f(x)=f(y)$, ist immer eine Äquivalenzrelation."]
 ],
 f:[
  ["Aus symmetrisch und transitiv folgt reflexiv.","Die leere Relation auf $\\{1\\}$ ist symmetrisch und transitiv, aber nicht reflexiv."],
  ["Die Vereinigung zweier Äquivalenzrelationen ist eine.","Eine enthält $1\\sim2$, die andere $2\\sim3$. In der Vereinigung fehlt $1\\sim3$."]
 ]},
"1.8":{
 b:[
  ["Halbordnung","Reflexiv, antisymmetrisch (aus $x\\le y$ und $y\\le x$ folgt $x=y$) und transitiv.","$\\subseteq$ auf einer Potenzmenge"],
  ["Totalordnung und Kette","Je zwei Elemente sind vergleichbar. Eine Kette ist eine Teilmenge, in der das gilt."],
  ["Maximales Element","Es gibt kein echt größeres. Davon kann es mehrere geben."],
  ["Größtes Element","Größer oder gleich allen anderen. Es ist eindeutig und auch maximal."]
 ],
 s:[
  ["Lemma von Zorn","Hat in einer nichtleeren Halbordnung jede Kette eine obere Schranke, dann gibt es ein maximales Element."]
 ],
 f:[
  ["Maximal bedeutet dasselbe wie größtes.","In $\\{\\{1\\},\\{2\\}\\}$ mit $\\subseteq$ sind beide Elemente maximal, keines ist das größte."],
  ["Antisymmetrisch heißt nicht symmetrisch.","Die Gleichheit ist symmetrisch und antisymmetrisch."],
  ["In einer Halbordnung sind je zwei Elemente vergleichbar.","$\\{1\\}$ und $\\{2\\}$ sind bezüglich $\\subseteq$ nicht vergleichbar."]
 ]},
"1.9":{
 b:[
  ["Gruppe","Assoziative Verknüpfung mit neutralem Element $e$, und jedes $a$ hat ein Inverses $a^{-1}$. Abelsch heißt zusätzlich $ab=ba$.","$(\\Z,+)$, $(\\Q\\setminus\\{0\\},\\cdot)$, $S_n$"],
  ["Untergruppe","Nichtleere Teilmenge $U$, in der mit $a,b$ auch $ab^{-1}$ liegt."],
  ["Ordnung eines Elements","Das kleinste $n\\ge1$ mit $a^n=e$.","In $\\Z_6$ hat 2 die Ordnung 3."]
 ],
 s:[
  ["Rechenregeln","$(ab)^{-1}=b^{-1}a^{-1}$. Man darf kürzen: Aus $ax=ay$ folgt $x=y$."],
  ["Lagrange","In einer endlichen Gruppe teilt die Größe jeder Untergruppe und die Ordnung jedes Elements die Gruppenordnung."]
 ],
 f:[
  ["Die Vereinigung zweier Untergruppen ist eine Untergruppe.","$2\\Z\\cup3\\Z$ enthält 2 und 3, aber nicht 5. Der Durchschnitt ist dagegen immer eine."],
  ["Aus $a^2=e$ folgt $a=e$.","In $S_3$ gilt $(1\\;2)^2=\\id$."],
  ["Jede Gruppe ist abelsch.","$S_3$ ist es nicht."]
 ]},
"1.10":{
 b:[
  ["Ring","$(R,+)$ ist eine abelsche Gruppe, $\\cdot$ ist assoziativ, und es gelten die Distributivgesetze.","$\\Z$, $\\Z_n$, $K^{n\\times n}$"],
  ["Körper","Kommutativer Ring mit $1\\ne0$, in dem jedes $a\\ne0$ ein multiplikatives Inverses hat.","$\\Q$, $\\R$, $\\C$, $\\Z_p$ für prime $p$"],
  ["Nullteiler","$a\\ne0$ und $b\\ne0$ mit $ab=0$. In Körpern gibt es keine.","$2\\cdot3=0$ in $\\Z_6$"]
 ],
 s:[
  ["$\\Z_n$","$\\Z_n$ ist genau dann ein Körper, wenn $n$ eine Primzahl ist."],
  ["Endliche Körper","Die Anzahl der Elemente ist immer eine Primzahlpotenz."]
 ],
 f:[
  ["Ohne Nullteiler ist ein Ring schon ein Körper.","$\\Z$ hat keine Nullteiler, aber 2 hat kein Inverses."],
  ["Der Körper mit 4 Elementen ist $\\Z_4$.","In $\\Z_4$ ist $2\\cdot2=0$. Es gibt einen Körper mit 4 Elementen, aber er sieht anders aus."]
 ]},
"1.11":{
 b:[
  ["Homomorphismus","$\\varphi(ab)=\\varphi(a)\\varphi(b)$, bei Ringen auch $\\varphi(a+b)=\\varphi(a)+\\varphi(b)$.","$e^{x+y}=e^x\\cdot e^y$"],
  ["Kern","Alles, was auf das neutrale Element geschickt wird, bei Ringen auf 0."],
  ["Isomorphismus","Bijektiver Homomorphismus. Die Umkehrabbildung ist dann auch einer."]
 ],
 s:[
  ["Automatisch","$\\varphi(e)=e$ und $\\varphi(a^{-1})=\\varphi(a)^{-1}$."],
  ["Injektivität","$\\varphi$ ist genau dann injektiv, wenn der Kern nur $e$ enthält."],
  ["Körper","Ein Körperhomomorphismus mit $\\varphi(1)=1$ ist immer injektiv."]
 ],
 f:[
  ["Aus $\\varphi(e)=e$ folgt, dass $\\varphi$ ein Homomorphismus ist.","$x\\mapsto x^2$ auf $(\\Z,+)$ schickt 0 auf 0, aber $(1+1)^2\\ne1^2+1^2$."]
 ]},
"1.12":{
 b:[
  ["Charakteristik","Das kleinste $n\\ge1$, für das die Summe von $n$ Einsen 0 ist. Gibt es keines, ist die Charakteristik 0.","$\\Z_5$ hat 5, $\\Q$ hat 0"]
 ],
 s:[
  ["Mögliche Werte","Die Charakteristik eines Körpers ist 0 oder eine Primzahl."],
  ["Endliche Körper","Sie haben Charakteristik $p>0$. Ein Körper mit Charakteristik 0 ist immer unendlich."],
  ["Charakteristik 2","Dort ist $a=-a$ und $(a+b)^2=a^2+b^2$."]
 ],
 f:[
  ["Charakteristik $p>0$ heißt, dass der Körper endlich ist.","Der Körper der rationalen Funktionen über $\\Z_p$ ist unendlich und hat Charakteristik $p$."]
 ]},
"1.13":{
 b:[
  ["Permutation","Bijektion von $\\{1,\\dots,n\\}$ auf sich. Alle zusammen bilden $S_n$ mit $n!$ Elementen."],
  ["Zyklus","$(a_1\\;a_2\\;\\dots\\;a_k)$ schickt $a_1\\mapsto a_2\\mapsto\\dots\\mapsto a_k\\mapsto a_1$. Eine Transposition ist ein Zyklus der Länge 2."],
  ["Fehlstand","Ein Paar $i<j$ mit $\\sigma(i)>\\sigma(j)$."],
  ["Signum","$+1$ bei gerader, $-1$ bei ungerader Anzahl von Fehlständen. Mit der Anzahl der Transpositionen kommt dasselbe heraus."]
 ],
 s:[
  ["Homomorphismus","$\\sgn(\\sigma\\tau)=\\sgn\\sigma\\cdot\\sgn\\tau$. Für $n\\ge2$ ist genau die Hälfte von $S_n$ gerade."],
  ["Zyklen","Ein Zyklus der Länge $k$ hat Ordnung $k$ und Signum $(-1)^{k-1}$."],
  ["Zerlegung","Jede Permutation ist ein Produkt disjunkter Zyklen und auch ein Produkt von Transpositionen."]
 ],
 f:[
  ["Ein Zyklus der Länge 3 ist ungerade.","Er besteht aus 2 Transpositionen und ist gerade."],
  ["$S_n$ ist abelsch.","Ab $n=3$ nicht: $(1\\;2)(2\\;3)\\ne(2\\;3)(1\\;2)$."]
 ]},
"2.2":{
 b:[
  ["Vektorraum über $K$","Eine abelsche Gruppe $(V,+)$ mit Skalarmultiplikation, für die $1\\cdot v=v$, $(\\lambda\\mu)v=\\lambda(\\mu v)$ und beide Distributivgesetze gelten.","$K^n$, Matrizen, Polynome, Funktionen $\\R\\to\\R$"]
 ],
 s:[
  ["Produkt gleich null","Aus $\\lambda v=0$ folgt $\\lambda=0$ oder $v=0$."],
  ["Endliche Körper","Hat $K$ genau $q$ Elemente und $V$ Dimension $n$, dann hat $V$ genau $q^n$ Elemente."]
 ],
 f:[
  ["Der Körper ist nebensächlich.","$\\C$ hat über $\\R$ die Dimension 2, über $\\C$ die Dimension 1."],
  ["Jede abelsche Gruppe ist ein $\\Q$-Vektorraum.","In $\\Z_2$ müsste $\\frac12\\cdot1$ ein Element $x$ mit $x+x=1$ sein. Das gibt es nicht."]
 ]},
"2.3":{
 b:[
  ["Unterraum","Teilmenge $U$, die 0 enthält und unter Summen und Vielfachen abgeschlossen ist.","$\\{(x,y)\\mid y=2x\\}$"],
  ["Linearkombination","$\\lambda_1v_1+\\dots+\\lambda_nv_n$, immer mit endlich vielen Summanden."],
  ["Lineare Hülle $[M]$","Alle Linearkombinationen von Vektoren aus $M$. Das ist der kleinste Unterraum, der $M$ enthält.","$[\\emptyset]=\\{0\\}$"]
 ],
 s:[
  ["Durchschnitt","Der Durchschnitt beliebig vieler Unterräume ist ein Unterraum."],
  ["Vereinigung","$U_1\\cup U_2$ ist nur dann ein Unterraum, wenn einer den anderen enthält."],
  ["Hülle","Aus $M\\subseteq N$ folgt $[M]\\subseteq[N]$. $[M]=M$ gilt genau für Unterräume."]
 ],
 f:[
  ["$\\{x\\mid x_1=1\\}$ ist ein Unterraum.","Der Nullvektor fehlt."],
  ["$[M\\cap N]=[M]\\cap[N]$","$M=\\{e_1\\}$, $N=\\{2e_1\\}$: Links steht $\\{0\\}$, rechts $[e_1]$."]
 ]},
"2.4":{
 b:[
  ["Linear unabhängig","Aus $\\lambda_1v_1+\\dots+\\lambda_nv_n=0$ folgt, dass alle $\\lambda_i=0$ sind. Eine unendliche Menge ist es, wenn jede endliche Teilmenge es ist."],
  ["Linear abhängig","Es gibt eine Linearkombination gleich 0, in der nicht alle Koeffizienten 0 sind. Gleichwertig: Ein Vektor ist Linearkombination der anderen."]
 ],
 s:[
  ["Teilmengen","Teilmengen linear unabhängiger Mengen sind linear unabhängig. Obermengen linear abhängiger Mengen sind linear abhängig."],
  ["Nullvektor","Jede Menge, die 0 enthält, ist linear abhängig. $\\emptyset$ ist linear unabhängig."],
  ["Erweitern","Ist $S$ linear unabhängig und $v\\notin[S]$, dann ist auch $S\\cup\\{v\\}$ linear unabhängig."]
 ],
 f:[
  ["Sind je zwei Vektoren linear unabhängig, dann sind es alle zusammen.","$(1,0),(0,1),(1,1)$"],
  ["Der Körper spielt keine Rolle.","$\\{1,i\\}$ ist über $\\R$ linear unabhängig, über $\\C$ nicht."],
  ["$v+w$ und $v-w$ sind linear unabhängig, wenn $v,w$ es sind.","In Charakteristik 2 ist $v-w=v+w$."]
 ]},
"2.5":{
 b:[
  ["Erzeugendensystem","Eine Menge $S$ mit $[S]=V$. Überflüssige Vektoren sind erlaubt."],
  ["Basis","Linear unabhängiges Erzeugendensystem. Gleichwertig: maximal linear unabhängig, oder minimales Erzeugendensystem."],
  ["Koordinaten","Die eindeutigen Koeffizienten von $v$ bezüglich einer Basis.","$(3,1)$ hat bezüglich $\\big((1,1),(1,-1)\\big)$ die Koordinaten $(2,1)$."]
 ],
 s:[
  ["Existenz","Jeder Vektorraum hat eine Basis. Jede linear unabhängige Menge lässt sich zu einer Basis ergänzen, jedes Erzeugendensystem enthält eine."],
  ["Austauschlemma","Kommt $b$ in der Darstellung von $v$ mit einem Koeffizienten $\\ne0$ vor, darf man $b$ in der Basis durch $v$ ersetzen."]
 ],
 f:[
  ["Die Basis ist eindeutig.","$\\{e_1,e_2\\}$ und $\\{e_1,e_1+e_2\\}$ sind beide Basen des $\\R^2$."],
  ["Der Durchschnitt zweier Erzeugendensysteme ist eines.","$\\{e_1,e_2\\}$ und $\\{e_1+e_2,\\,e_2\\}$ haben nur $e_2$ gemeinsam."]
 ]},
"2.6":{
 b:[
  ["Dimension","Anzahl der Elemente einer Basis. Alle Basen sind gleich groß.","$\\dim K^{m\\times n}=m\\cdot n$"]
 ],
 s:[
  ["Anzahlen","In Dimension $n$ hat jede linear unabhängige Menge höchstens $n$ Elemente, jedes Erzeugendensystem mindestens $n$. $n$ linear unabhängige Vektoren sind schon eine Basis."],
  ["Unterräume","$\\dim U\\le\\dim V$. Ist $\\dim V$ endlich und $\\dim U=\\dim V$, dann ist $U=V$."],
  ["Endliche Körper","Über einem Körper mit $q$ Elementen hat ein Raum der Dimension $n$ genau $q^n$ Elemente."]
 ],
 f:[
  ["Unendlich viele Vektoren heißt unendliche Dimension.","$\\R$ über $\\R$ hat Dimension 1."],
  ["Aus $U\\subseteq V$ und gleicher Dimension folgt immer $U=V$.","In unendlicher Dimension nicht: $[x,x^2,x^3,\\dots]$ ist ein echter Unterraum der Polynome."]
 ]},
"2.7":{
 b:[
  ["Rang","Maximale Anzahl linear unabhängiger Zeilen. Bei den Spalten kommt dieselbe Zahl heraus."],
  ["Elementare Zeilenumformung","Zwei Zeilen vertauschen, eine Zeile mit $\\lambda\\ne0$ multiplizieren, ein Vielfaches einer Zeile zu einer anderen addieren."],
  ["Zeilenstufenform","Jede Zeile beginnt mit mehr Nullen als die darüber. Der Rang ist die Anzahl der Zeilen $\\ne0$.","$\\m{1&2&3\\\\0&1&4\\\\0&0&0}$ hat Rang 2"]
 ],
 s:[
  ["Umformungen","Zeilenumformungen ändern weder den Zeilenraum noch den Rang."],
  ["Schranke","Für $A\\in K^{m\\times n}$ ist $\\Rang A\\le m$ und $\\Rang A\\le n$."]
 ],
 f:[
  ["Zeilenumformungen lassen den Spaltenraum gleich.","Vertauscht man in $\\m{1\\\\0}$ die Zeilen, wird aus $[e_1]$ der Raum $[e_2]$."],
  ["$\\Rang(A+B)=\\Rang A+\\Rang B$","$B=-A$"]
 ]},
"2.8":{
 b:[
  ["Summe $U+W$","Alle Vektoren $u+w$. Das ist der kleinste Unterraum, der $U$ und $W$ enthält."],
  ["Direkte Summe $U\\oplus W$","Summe mit $U\\cap W=\\{0\\}$. Dann ist die Darstellung $v=u+w$ eindeutig."],
  ["Komplement","Ein Unterraum $W$ mit $U\\oplus W=V$.","Im $\\R^2$ ist $[e_2]$ ein Komplement von $[e_1]$, aber auch $[e_1+e_2]$."]
 ],
 s:[
  ["Dimensionsformel","$\\dim(U+W)=\\dim U+\\dim W-\\dim(U\\cap W)$"],
  ["Existenz","Jeder Unterraum hat ein Komplement. Eindeutig ist es nur für $\\{0\\}$ und $V$."],
  ["Mehr als zwei Summanden","Direkt heißt: Jeder Summand trifft die Summe der übrigen nur in 0."]
 ],
 f:[
  ["Das Komplement ist $V\\setminus U$.","Die Mengendifferenz enthält 0 nicht und ist nie ein Unterraum."],
  ["Paarweise Schnitte $\\{0\\}$ reichen für eine direkte Summe.","Drei verschiedene Geraden im $\\R^2$"]
 ]},
"3.2":{
 b:[
  ["Lineare Abbildung","$f(u+v)=f(u)+f(v)$ und $f(\\lambda v)=\\lambda f(v)$.","Ableiten, Spiegeln, Drehen um 0"],
  ["Isomorphismus","Bijektive lineare Abbildung. Endlichdimensionale Räume sind genau dann isomorph, wenn sie gleiche Dimension haben."]
 ],
 s:[
  ["Automatisch","$f(0)=0$. Bilder und Urbilder von Unterräumen sind Unterräume."],
  ["Basis","Auf einer Basis darf man die Werte frei wählen, und dazu gibt es genau eine lineare Abbildung."],
  ["Linear unabhängige Menge","Werte auf einer linear unabhängigen Menge $S$ lassen sich immer linear fortsetzen. Eindeutig ist das (für $W\\ne\\{0\\}$) nur, wenn $S$ schon erzeugt."]
 ],
 f:[
  ["Auf einem Erzeugendensystem darf man die Werte frei wählen.","Ist $e_1\\mapsto0$ und $e_2\\mapsto0$, dann muss $e_1+e_2\\mapsto0$ sein."],
  ["$x\\mapsto x+1$ ist linear.","0 geht auf 1."]
 ]},
"3.3":{
 b:[
  ["Darstellungsmatrix","In Spalte $j$ stehen die Koordinaten von $f(b_j)$ bezüglich der Basis im Zielraum.","Vierteldrehung im $\\R^2$: $\\m{0&-1\\\\1&0}$"]
 ],
 s:[
  ["Rechnen mit Koordinaten","Matrix mal Koordinaten von $v$ ergibt die Koordinaten von $f(v)$."],
  ["Verkettung","Die Matrix von $g\\circ f$ ist das Produkt der Matrizen, erst die von $g$, dann die von $f$."],
  ["Dimension","Der Raum der linearen Abbildungen $V\\to W$ hat Dimension $\\dim V\\cdot\\dim W$, wenn beide Räume endlichdimensional sind."]
 ],
 f:[
  ["Die Bilder der Basisvektoren stehen in den Zeilen.","Sie stehen in den Spalten."],
  ["Die Matrix hängt nur von $f$ ab.","Die Identität hat nur dann die Einheitsmatrix, wenn man links und rechts dieselbe Basis nimmt."]
 ]},
"3.4":{
 b:[
  ["Matrixprodukt","Der Eintrag $(i,k)$ von $AB$ ist Zeile $i$ von $A$ mal Spalte $k$ von $B$. $(m\\times n)\\cdot(n\\times p)$ gibt $m\\times p$."],
  ["Transponierte","$A^T$ entsteht durch Vertauschen von Zeilen und Spalten."],
  ["Nilpotent","Eine Potenz von $A$ ist 0.","$\\m{0&1\\\\0&0}$"]
 ],
 s:[
  ["Rechenregeln","Assoziativ und distributiv. $(AB)^T=B^TA^T$."],
  ["Rang","$\\Rang(AB)\\le\\Rang A$ und $\\Rang(AB)\\le\\Rang B$."]
 ],
 f:[
  ["$AB=BA$","$\\m{1&0\\\\0&0}\\m{0&1\\\\0&0}=\\m{0&1\\\\0&0}$, in der anderen Reihenfolge kommt 0 heraus."],
  ["Aus $AB=0$ folgt $A=0$ oder $B=0$.","$A=B=\\m{0&1\\\\0&0}$"],
  ["Man darf kürzen.","Nur mit regulären Matrizen."]
 ]},
"3.5":{
 b:[
  ["Regulär","Quadratische Matrix mit einer Inversen: $AA^{-1}=A^{-1}A=E$."],
  ["$\\GL_n(K)$","Die Gruppe der regulären $n\\times n$-Matrizen mit der Multiplikation."]
 ],
 s:[
  ["Gleichwertig","$A$ ist regulär. Der Rang ist $n$. Die Spalten sind linear unabhängig. Die Zeilen sind linear unabhängig. $Ax=0$ hat nur die Lösung 0. Die Determinante ist nicht 0."],
  ["Inverse","$(AB)^{-1}=B^{-1}A^{-1}$ und $(A^T)^{-1}=(A^{-1})^T$."],
  ["Eine Seite reicht","Für quadratische Matrizen folgt aus $AB=E$ schon $BA=E$."]
 ],
 f:[
  ["Die Summe regulärer Matrizen ist regulär.","$E+(-E)=0$"],
  ["Eine Matrix ohne Nullzeile ist regulär.","$\\m{1&1\\\\1&1}$"]
 ]},
"3.6":{
 b:[
  ["Kern","Alle $v$ mit $f(v)=0$. Ein Unterraum von $V$.","Für $f(x,y)=x+y$ ist der Kern $[(1,-1)]$."],
  ["Bild","Alle Werte $f(v)$. Ein Unterraum von $W$, bei Matrizen der Spaltenraum."],
  ["Rang und Defekt","Rang ist die Dimension des Bildes, Defekt die Dimension des Kerns."]
 ],
 s:[
  ["Rangsatz","$\\dim V=\\text{Rang}+\\text{Defekt}$, für endliches $\\dim V$."],
  ["Injektiv","$f$ ist genau dann injektiv, wenn $\\ker f=\\{0\\}$ ist."],
  ["Gleiche endliche Dimension","Dann sind injektiv, surjektiv und bijektiv gleichwertig."],
  ["Verschiedene Dimension","Für $\\dim V>\\dim W$ ist $f$ nie injektiv, für $\\dim V<\\dim W$ nie surjektiv."]
 ],
 f:[
  ["Injektiv und surjektiv sind immer gleichwertig.","In unendlicher Dimension nicht: Der Rechtsshift $(a_0,a_1,\\dots)\\mapsto(0,a_0,a_1,\\dots)$ ist injektiv, aber nicht surjektiv."],
  ["Kern und Bild schneiden sich nur in 0.","Für $\\m{0&1\\\\0&0}$ sind Kern und Bild beide $[e_1]$."]
 ]},
"4.2":{
 b:[
  ["Linearform","Lineare Abbildung $V\\to K$.","$(x,y)\\mapsto2x-y$"],
  ["Dualraum $V^*$","Der Vektorraum aller Linearformen auf $V$."],
  ["Hyperebene","Unterraum mit eindimensionalem Komplement."]
 ],
 s:[
  ["Linearform $\\ne0$","Sie ist surjektiv, und ihr Kern ist eine Hyperebene."],
  ["Fortsetzung","Auf einer Basis darf man die Werte frei wählen. Bei $V=U\\oplus W$ legen die Werte auf $U$ und $W$ die Linearform fest."]
 ],
 f:[
  ["$\\{v\\mid f(v)=1\\}$ ist der Kern einer Linearform.","0 liegt nicht darin."]
 ]},
"4.3":{
 b:[
  ["Koordinatenform $b_i^*$","Liest den Koeffizienten von $b_i$ ab: $b_i^*(b_i)=1$ und $b_i^*(b_j)=0$ für $j\\ne i$."],
  ["Duale Basis","Die Koordinatenformen einer Basis bei endlicher Dimension."]
 ],
 s:[
  ["Endliche Dimension","$\\dim V^*=\\dim V$, und jede Linearform ist $f=\\sum f(b_i)\\,b_i^*$."]
 ],
 f:[
  ["Die Koordinatenformen sind immer eine Basis von $V^*$.","In unendlicher Dimension nicht: Die Form mit $f(b_i)=1$ für alle $i$ ist keine endliche Linearkombination."],
  ["$b_1^*$ hängt nur von $b_1$ ab.","Ändert man $b_2$, ändert sich auch $b_1^*$."]
 ]},
"4.4":{
 b:[
  ["Übergangsmatrix","Rechnet Koordinaten bezüglich einer Basis in Koordinaten bezüglich einer anderen um. Sie ist immer regulär."],
  ["Ähnlich","$B=C^{-1}AC$ mit regulärem $C$. Beide Matrizen beschreiben dieselbe Abbildung $V\\to V$ in verschiedenen Basen."]
 ],
 s:[
  ["Äquivalenzrelation","Ähnlichkeit ist reflexiv, symmetrisch und transitiv. Ähnliche Matrizen haben gleichen Rang und gleiche Determinante."]
 ],
 f:[
  ["Ähnliche Matrizen sind gleich.","$\\m{1&0\\\\0&0}$ und $\\m{0&0\\\\0&1}$ sind ähnlich."]
 ]},
"4.6":{
 b:[
  ["Äquivalent","$B=C\\cdot A\\cdot D$ mit regulären $C$ und $D$."],
  ["Normalform","Links oben die Einheitsmatrix $E_r$, sonst Nullen. Dabei ist $r$ der Rang."]
 ],
 s:[
  ["Rang entscheidet","Zwei Matrizen gleicher Größe sind genau dann äquivalent, wenn sie denselben Rang haben."],
  ["Nur links oder nur rechts","$B=C\\cdot A$ mit regulärem $C$ heißt gleicher Zeilenraum. $B=A\\cdot D$ mit regulärem $D$ heißt gleicher Spaltenraum."]
 ],
 f:[
  ["Bei gleichem Rang gibt es immer ein $D$ mit $B=A\\cdot D$.","$A=\\m{1\\\\0}$, $B=\\m{0\\\\1}$"]
 ]},
"4.7":{
 b:[
  ["Homogenes System","$A\\cdot x=0$. Die Lösungsmenge ist der Kern von $A$, ein Unterraum der Dimension $n-\\Rang A$."],
  ["Inhomogenes System","$A\\cdot x=b$ mit $b\\ne0$. Ist $x_0$ eine Lösung, dann ist die Lösungsmenge $x_0+\\ker A$."]
 ],
 s:[
  ["Lösbarkeit","$A\\cdot x=b$ ist genau dann lösbar, wenn $b$ im Spaltenraum liegt, also $\\Rang A=\\Rang(A\\mid b)$ ist."],
  ["Kombinationen","Eine Linearkombination von Lösungen von $A\\cdot x=b$ ist wieder eine Lösung, wenn die Summe der Koeffizienten 1 ist."]
 ],
 f:[
  ["Die Lösungsmenge ist immer ein Unterraum.","Für $b\\ne0$ fehlt der Nullvektor."],
  ["Mehr Gleichungen als Unbekannte heißt unlösbar.","$b=0$ ist immer lösbar."]
 ]},
"4.8":{
 b:[
  ["Annullator $S^\\circ$","Alle Linearformen, die auf $S$ verschwinden. Er ist immer ein Unterraum von $V^*$."]
 ],
 s:[
  ["Hülle","$S^\\circ=[S]^\\circ$. Es reicht, eine Basis von $[S]$ zu prüfen."],
  ["Dimension","$\\dim U^\\circ=\\dim V-\\dim U$ bei endlicher Dimension."],
  ["Umkehrung","Aus $A\\subseteq B$ folgt $B^\\circ\\subseteq A^\\circ$."],
  ["Summe und Schnitt","$(U+W)^\\circ=U^\\circ\\cap W^\\circ$ und $(U\\cap W)^\\circ=U^\\circ+W^\\circ$."]
 ],
 f:[
  ["Größere Mengen haben größere Annullatoren.","$\\{0\\}^\\circ=V^*$, aber $V^\\circ=\\{0\\}$."]
 ]},
"4.9":{
 b:[
  ["Transponierte Abbildung $f^T$","$f^T(b^*)=b^*\\circ f$. Sie geht von $W^*$ nach $V^*$."]
 ],
 s:[
  ["Vertauschung","$f^T$ ist genau dann injektiv, wenn $f$ surjektiv ist, und genau dann surjektiv, wenn $f$ injektiv ist."],
  ["Bild","$a^*$ liegt genau dann im Bild von $f^T$, wenn $\\ker f\\subseteq\\ker a^*$ ist."],
  ["Matrix","Bezüglich der dualen Basen gehört zu $f^T$ die transponierte Matrix. Der Rang bleibt gleich."]
 ],
 f:[
  ["$(g\\circ f)^T=g^T\\circ f^T$","Die Reihenfolge dreht sich um: $f^T\\circ g^T$."]
 ]},
"5.3":{
 b:[
  ["Nebenklasse","$v+U=\\{v+u\\mid u\\in U\\}$, ein verschobener Unterraum."],
  ["Faktorraum $V/U$","Die Menge aller Nebenklassen. Die Null darin ist $U$ selbst."]
 ],
 s:[
  ["Gleichheit","$v+U=w+U$ gilt genau dann, wenn $v-w\\in U$ ist."],
  ["Dimension","$\\dim V/U=\\dim V-\\dim U$ bei endlicher Dimension. $V/U$ ist isomorph zu jedem Komplement von $U$."]
 ],
 f:[
  ["Ist $U$ unendlichdimensional, dann ist $V/U$ endlichdimensional.","$U=[b_2,b_4,b_6,\\dots]$ in einem Raum mit Basis $b_1,b_2,b_3,\\dots$"]
 ]},
"7.3":{
 b:[
  ["Determinantenform","$n$ Vektoren aus einem Raum der Dimension $n$ wird eine Zahl zugeordnet, linear in jedem Argument und 0, sobald zwei gleich sind."],
  ["Determinante","Die Determinantenform auf den Spalten einer Matrix mit $\\det E=1$."]
 ],
 s:[
  ["Basis","Eine Determinantenform $\\ne0$ ist genau auf linear unabhängigen Vektoren ungleich 0."],
  ["Rechenregeln","$\\det(AB)=\\det A\\cdot\\det B$, $\\;\\det A^T=\\det A$, $\\;\\det A^{-1}=\\frac1{\\det A}$, $\\;\\det(\\lambda A)=\\lambda^n\\det A$."],
  ["Vertauschen","Tauscht man zwei Vektoren, wechselt das Vorzeichen."],
  ["Vielfache","Je zwei Determinantenformen $\\ne0$ sind Vielfache voneinander."]
 ],
 f:[
  ["$\\det(A+B)=\\det A+\\det B$","Für $A=B=E$ mit $n=2$ über $\\R$ ist $4\\ne2$."]
 ]},
"7.4":{
 b:[
  ["Entwickeln","Nach einer Zeile oder Spalte mit vielen Nullen. Vorzeichen wie auf dem Schachbrett, links oben beginnt $+$."]
 ],
 s:[
  ["$2\\times2$","$\\det\\m{a&b\\\\c&d}=ad-bc$"],
  ["Dreiecksmatrix","Die Determinante ist das Produkt der Diagonale."],
  ["Umformungen","Ein Vielfaches einer Zeile zu einer anderen addieren ändert nichts. Vertauschen dreht das Vorzeichen um. Eine Zeile mit $\\lambda$ multiplizieren multipliziert die Determinante mit $\\lambda$."]
 ],
 f:[
  ["Zuerst entwickeln, dann schauen.","Zuerst prüfen, ob Zeilen oder Spalten linear abhängig sind. Dann ist die Determinante sofort 0."]
 ]}
};
