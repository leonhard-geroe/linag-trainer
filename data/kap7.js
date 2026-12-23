// Kapitel 7: Aufgaben (Wahr/Falsch) und Multiple Choice. Format siehe README.
AUFGABEN.push(
{"id":"p250307-1","src":"Prüfung 7.3.2025 · Frage 1","sec":"7.3",
 "stem":"Sei $\\GL_3(\\R)$ die Gruppe der regulären $3\\times 3$-Matrizen über $\\R$.",
 "s":[
  {"t":"$\\{A\\in \\GL_3(\\R)\\mid \\det A<0\\}$ ist eine Untergruppe von $\\GL_3(\\R)$.","a":0,"w":"Eine Untergruppe enthält das neutrale Element $E$. Es ist aber $\\det E=1>0$. Auch das Produkt geht schief: Negativ mal negativ ist positiv.","h":"Liegt das neutrale Element in der Menge?"},
  {"t":"$\\{A\\in \\GL_3(\\R)\\mid \\det A\\in \\N\\}$ ist eine Untergruppe von $\\GL_3(\\R)$.","a":0,"w":"Die Menge ist nicht unter Inversen abgeschlossen.\nGegenbeispiel: $\\det(2E)=2^3=8\\in\\N$. Die Inverse hat Determinante $\\frac18$, und das ist keine natürliche Zahl.","h":"Was passiert mit der Determinante beim Invertieren?"},
  {"t":"$\\{A\\in \\GL_3(\\R)\\mid \\det A\\ge 0\\}$ ist ein Normalteiler von $\\GL_3(\\R)$.","a":1,"w":"Reguläre Matrizen haben nie Determinante 0, gemeint sind also die mit $\\det A>0$. Das ist eine Untergruppe, weil $\\det(AB)=\\det A\\cdot\\det B$ und $\\det A^{-1}=\\frac1{\\det A}$ positiv bleiben.\nNormalteiler: Für jedes reguläre $B$ ist $\\det(BAB^{-1})=\\det B\\cdot\\det A\\cdot\\frac1{\\det B}=\\det A>0$.","h":"Kann die Determinante einer regulären Matrix 0 sein? Berechne dann $\\det(C^{-1}AC)$."}
 ]},
{"id":"p250307-2","src":"Prüfung 7.3.2025 · Frage 2","sec":"7.3",
 "stem":"Sei $V$ ein $n$-dimensionaler Vektorraum mit $n\\ge1$, und seien $\\Delta$, $\\Delta'$ Determinantenformen von $V$ und $b_1,\\dots,b_n,c_1,\\dots,c_n\\in V$ beliebig.",
 "s":[
  {"t":"$\\Delta (b_1,\\dots,b_n)\\cdot \\Delta '(c_1,\\dots,c_n)=\\Delta '(b_1,\\dots,b_n)\\cdot \\Delta (c_1,\\dots,c_n)$.","a":1,"w":"Je zwei Determinantenformen auf $V$ sind Vielfache voneinander. Ist $\\Delta\\ne0$, dann ist $\\Delta'=\\lambda\\Delta$, und beide Seiten sind $\\lambda\\cdot\\Delta(b_1,\\dots,b_n)\\cdot\\Delta(c_1,\\dots,c_n)$. Ist $\\Delta=0$, dann sind beide Seiten 0.","h":"Je zwei Determinantenformen $\\ne0$ sind Vielfache voneinander."},
  {"t":"$\\Delta (b_1,\\dots,b_n)\\cdot \\Delta '(b_1,\\dots,b_n)=\\Delta (c_1,\\dots,c_n)\\cdot \\Delta '(c_1,\\dots,c_n)$.","a":0,"w":"Links stehen nur die $b_i$, rechts nur die $c_i$. Beide Seiten haben nichts miteinander zu tun.\nGegenbeispiel: $\\Delta=\\Delta'\\ne0$, $b_1,\\dots,b_n$ eine Basis und $c_1=\\dots=c_n=0$. Links steht $\\Delta(b_1,\\dots,b_n)^2\\ne0$, rechts 0.","h":"Wähle die $b_i$ linear unabhängig und die $c_i$ linear abhängig."},
  {"t":"$\\Delta (b_1,\\dots,b_n)\\cdot \\Delta '(b_2,\\dots,b_n,b_1)=\\Delta '(b_1,\\dots,b_n)\\cdot \\Delta (b_2,\\dots,b_n,b_1)$.","a":1,"w":"Je zwei Determinantenformen sind Vielfache voneinander. Für $\\Delta'=\\lambda\\Delta$ sind beide Seiten $\\lambda\\cdot\\Delta(b_1,\\dots,b_n)\\cdot\\Delta(b_2,\\dots,b_n,b_1)$. Ist $\\Delta=0$, dann sind beide Seiten 0.","h":"Je zwei Determinantenformen $\\ne0$ sind Vielfache voneinander."}
 ]},
{"id":"p250307-3","src":"Prüfung 7.3.2025 · Frage 3","sec":"7.3",
 "stem":"Seien $\\{b_1,b_2,b_3\\}$, $\\{c_1,c_2,c_3\\}$ Basen des $\\R^3$, $B$ bzw. $C$ die Matrix mit diesen Spalten.",
 "s":[
  {"t":"Ist $\\det B>0$, so ist auch $\\det C>0$.","a":0,"w":"Das Vorzeichen der Determinante hängt von der Reihenfolge der Basisvektoren ab.\nGegenbeispiel: $B=E$ mit $\\det B=1$. Vertauscht man zwei Spalten, erhält man eine Matrix $C$ mit $\\det C=-1$, und auch ihre Spalten sind eine Basis.","h":"Was passiert, wenn man zwei Spalten vertauscht?"},
  {"t":"$\\exists D\\in \\R^{3\\times 3}\\;\\allowbreak (C=B\\cdot D\\cdot D)$.","a":0,"w":"Aus $C=B\\cdot D\\cdot D$ folgt $\\det C=\\det B\\cdot(\\det D)^2$. Ein Quadrat ist nie negativ, $\\det C$ und $\\det B$ hätten also dasselbe Vorzeichen.\nGegenbeispiel: $B=E$ und $C$ entsteht aus $E$ durch Vertauschen zweier Spalten. Dann ist $\\det B=1$ und $\\det C=-1$.","h":"Welches Vorzeichen hat $(\\det D)^2$?"},
  {"t":"$\\exists D\\in \\R^{3\\times 3}\\;\\allowbreak (C=B\\cdot D)$.","a":1,"w":"Die Spalten von $B$ sind eine Basis, also ist $B$ regulär. Man nimmt $D=B^{-1}C$, dann ist $B\\cdot D=C$.","h":"Ist $B$ regulär?"}
 ]},
{"id":"p230317-8","src":"Prüfung 17.3.2023 · Frage 8","sec":"7.3","fam":"p230113-14",
 "stem":"Sei $n\\ge 2$ und $M$ die Menge der Matrizen $A\\in \\GL_n(\\R)$ mit $\\det A>0$.",
 "s":[
  {"t":"$M$ ist unter Multiplikation abgeschlossen.","a":1,"w":"Es ist $\\det(AB)=\\det A\\cdot\\det B$, und das Produkt zweier positiver Zahlen ist positiv.","h":"Benutze $\\det(A\\cdot B)=\\det A\\cdot\\det B$."},
  {"t":"$M$ ist unter Inversen abgeschlossen.","a":1,"w":"Aus $A\\cdot A^{-1}=E$ folgt $\\det A\\cdot\\det A^{-1}=1$, also $\\det A^{-1}=\\frac1{\\det A}$. Der Kehrwert einer positiven Zahl ist positiv.","h":"Wie hängt $\\det A^{-1}$ mit $\\det A$ zusammen?"},
  {"t":"$M$ ist unter Transposition abgeschlossen.","a":1,"w":"Transponieren ändert die Determinante nicht: $\\det A^T=\\det A$. Sie bleibt also positiv.","h":"Wie hängt $\\det A^T$ mit $\\det A$ zusammen?"}
 ]},
{"id":"p230317-9","src":"Prüfung 17.3.2023 · Frage 9","sec":"7.3",
 "stem":"Sei $V$ ein 4-dimensionaler Vektorraum über $\\R$, $\\Delta \\colon V^4\\to \\R$ eine nichtkonstante Determinantenform, $a_1,\\dots,a_4$ linear unabhängig.",
 "s":[
  {"t":"$\\Delta (a_1,\\,a_1+a_2,\\,a_2+a_3,\\,a_4)\\ne 0$.","a":1,"w":"Eine nichtkonstante Determinantenform ist genau auf linear unabhängigen Vektoren ungleich 0. Die Vektoren $a_1,\\;a_1+a_2,\\;a_2+a_3,\\;a_4$ sind linear unabhängig, denn man bekommt der Reihe nach $a_1,a_2,a_3,a_4$ zurück.","h":"Sind die vier Vektoren linear unabhängig?"},
  {"t":"$\\Delta (a_1+a_2,\\,a_2+a_3,\\,a_3+a_1,\\,a_1)\\ne 0$.","a":0,"w":"Alle vier Vektoren $a_1+a_2,\\;a_2+a_3,\\;a_3+a_1,\\;a_1$ liegen in $[a_1,a_2,a_3]$. Dieser Raum hat nur Dimension 3, also sind vier Vektoren darin linear abhängig. Auf linear abhängigen Vektoren ist $\\Delta=0$.","h":"In welchem Raum liegen alle vier Vektoren?"},
  {"t":"$\\Delta (a_1,a_2,a_3,a_4)=\\Delta (a_2,a_1,a_4,a_3)$.","a":1,"w":"Man vertauscht einmal $a_1$ mit $a_2$ und einmal $a_3$ mit $a_4$. Jede Vertauschung zweier Vektoren dreht das Vorzeichen um, zwei Vertauschungen heben sich auf.","h":"Wie viele Vertauschungen sind nötig?"}
 ]},
{"id":"p230317-12","src":"Prüfung 17.3.2023 · Frage 12","sec":"7.3","fam":"p230131-12",
 "stem":"Sei $K$ ein Körper und $n\\ge2$. Auf $\\GL_n(K)$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}\\det A=\\det B$.",
 "s":[
  {"t":"Gilt $R(A,B)$, so gilt auch $R(A^{-1},B^{-1})$.","a":1,"w":"Es ist $\\det A^{-1}=\\frac1{\\det A}$. Aus $\\det A=\\det B$ folgt also $\\det A^{-1}=\\det B^{-1}$.","h":"Wie hängt $\\det A^{-1}$ mit $\\det A$ zusammen?"},
  {"t":"Gilt $R(A,B)$ und $R(A',B')$, so gilt auch $R(A\\cdot A',B\\cdot B')$.","a":1,"w":"Es ist $\\det(AA')=\\det A\\cdot\\det A'$ und $\\det(BB')=\\det B\\cdot\\det B'$. Sind die Faktoren gleich, dann auch die Produkte.","h":"Benutze den Multiplikationssatz."},
  {"t":"$A\\mapsto \\det A$ ist ein Gruppenhomomorphismus $\\GL_n(K)\\to (K\\setminus \\{0\\},\\,\\cdot)$.","a":1,"w":"Reguläre Matrizen haben Determinante $\\ne0$, die Abbildung landet also in $K\\setminus\\{0\\}$. Homomorphismus heißt $\\det(AB)=\\det A\\cdot\\det B$, und das ist der Multiplikationssatz für Determinanten.","h":"Welche Werte hat $\\det$ auf regulären Matrizen? Benutze dann den Multiplikationssatz."}
 ]},
{"id":"p230131-8","src":"Prüfung 31.1.2023 · Frage 8","sec":"7.3",
 "stem":"Sei $V$ ein 3-dimensionaler Vektorraum über $\\R$, $\\Delta \\colon V^3\\to \\R$ eine nichtkonstante Determinantenform.",
 "s":[
  {"t":"Sind $a_1,a_2,a_3$ linear unabhängig, so gilt $\\Delta (a_1,a_2,a_3)\\ne 0$.","a":1,"w":"Drei linear unabhängige Vektoren sind in Dimension 3 eine Basis. Wäre $\\Delta$ auf dieser Basis 0, dann wäre $\\Delta$ wegen der Linearität in jedem Argument überall 0. $\\Delta$ ist aber nicht konstant.","h":"Drei linear unabhängige Vektoren sind hier eine Basis. Kann $\\Delta$ auf einer Basis 0 sein?"},
  {"t":"Sind $a_1,a_2,a_3$ linear abhängig, so gilt $\\Delta (a_1,a_2,a_3)=0$.","a":1,"w":"Einer der Vektoren ist eine Linearkombination der anderen. Setzt man sie ein und zieht $\\Delta$ auseinander, steht in jedem Summanden ein Vektor doppelt. Mit zwei gleichen Vektoren ist $\\Delta=0$, also ist die ganze Summe 0.","h":"Schreibe einen Vektor als Linearkombination der anderen und setze ein."},
  {"t":"Für alle $a_1,a_2,a_3\\in V$ gilt $\\Delta (a_2,a_3,a_1)\\ne \\Delta (a_1,a_2,a_3)$.","a":0,"w":"Von $(a_1,a_2,a_3)$ nach $(a_2,a_3,a_1)$ kommt man mit zwei Vertauschungen: erst $a_1$ mit $a_2$, dann $a_1$ mit $a_3$. Jede dreht das Vorzeichen um, zusammen bleibt es gleich. Die beiden Werte sind also immer gleich.","h":"Wie viele Vertauschungen führen von $(a_1,a_2,a_3)$ zu $(a_2,a_3,a_1)$?"}
 ]},
{"id":"p230131-12","src":"Prüfung 31.1.2023 · Frage 12","sec":"7.3","fam":"p230131-12",
 "stem":"Sei $n\\ge2$. Auf $\\GL_n(K)$ gelte $R(A,B)\\mathrel{:\\Leftrightarrow}\\det A=\\det B$.",
 "s":[
  {"t":"$R$ ist eine Äquivalenzrelation.","a":1,"w":"$R$ vergleicht nur den Wert $\\det A$ mit dem Wert $\\det B$. Gleichheit von Werten ist reflexiv, symmetrisch und transitiv, das überträgt sich auf $R$.","h":"$R$ vergleicht nur zwei Zahlen miteinander."},
  {"t":"Gilt $R(A,B)$ und $R(A',B')$, so gilt auch $R(A\\cdot A',\\,B\\cdot B')$.","a":1,"w":"Es ist $\\det(AA')=\\det A\\cdot\\det A'$ und $\\det(BB')=\\det B\\cdot\\det B'$. Sind die Faktoren gleich, dann auch die Produkte.","h":"Benutze den Multiplikationssatz."},
  {"t":"Gilt $R(A,B)$ und $R(A',B')$, so gilt auch $R(A+A',\\,B+B')$.","a":0,"w":"Die Determinante verträgt sich nicht mit der Addition.\nGegenbeispiel: $n=2$, $K=\\R$, $A=A'=B=E$ und $B'=\\m{2&0\\\\0&\\frac12}$. Alle vier Determinanten sind 1. Aber $\\det(A+A')=\\det(2E)=4$ und $\\det(B+B')=\\det\\m{3&0\\\\0&\\frac32}=\\frac92$.","h":"Verträgt sich die Determinante mit der Addition?"}
 ]},
{"id":"p210209-10","src":"Prüfung 9.2.2021 · Frage 10","sec":"7.4",
 "stem":"Über $\\Z_2\\colon A\\coloneqq \\m{1&1&1&1&0\\\\0&1&1&1&1\\\\1&1&1&0&0\\\\0&0&0&1&1\\\\1&1&1&1&1}$, $B\\coloneqq \\m{1&0\\\\1&1}$, $C\\coloneqq \\m{1&1&0\\\\0&1&0\\\\1&0&1}$.",
 "s":[
  {"t":"Die Determinante von $A$ beträgt 1.","a":0,"w":"Über $\\Z_2$ ist Zeile 3 plus Zeile 5 gleich $(0,0,0,1,1)$, und das ist genau Zeile 4. Die Zeilen sind also linear abhängig, und die Determinante ist 0.\nMerke: Vor dem Entwickeln erst nachsehen, ob Zeilen oder Spalten sich zu 0 addieren.","h":"Suche zuerst nach Zeilen, die sich als Summe anderer Zeilen ergeben."},
  {"t":"Die Determinante von $B$ beträgt 1.","a":1,"w":"$B$ ist eine Dreiecksmatrix. Die Determinante ist das Produkt der Diagonaleinträge $1\\cdot1=1$.","h":"Welche Form hat $B$?"},
  {"t":"Die Determinante von $C$ beträgt 1.","a":1,"w":"Entwickle nach der zweiten Zeile $(0,1,0)$. Es bleibt nur ein Summand: $1\\cdot\\det\\m{1&0\\\\1&1}=1$.","h":"Entwickle nach der Zeile mit den meisten Nullen."}
 ]},
{"id":"p210209-11","src":"Prüfung 9.2.2021 · Frage 11","sec":"7.3",
 "stem":"Auf $K^{n\\times n}$ mit $n\\ge2$ gelte $R(A,B)$ genau dann, wenn $A$ durch iterierte elementare Spaltenumformungen in $B$ übergeht. Erlaubt sind: Spalten vertauschen, eine Spalte mit $\\lambda\\ne0$ multiplizieren, ein Vielfaches einer Spalte zu einer anderen addieren.",
 "s":[
  {"t":"$R$ ist eine Äquivalenzrelation.","a":1,"w":"Reflexiv: Gar keine Umformung ist erlaubt.\nSymmetrisch: Jede elementare Umformung lässt sich durch eine elementare Umformung rückgängig machen.\nTransitiv: Man führt die Umformungen hintereinander aus.","h":"Kann man jede erlaubte Umformung rückgängig machen?"},
  {"t":"Für alle $A$, $B$ mit $\\det A\\ne 0$ und $\\det B\\ne 0$ gilt $R(A,B)$.","a":1,"w":"Eine Matrix mit Determinante $\\ne0$ ist regulär und lässt sich durch Spaltenumformungen auf $E$ bringen. Man geht also von $A$ zu $E$ und dann die Umformungen von $B$ rückwärts von $E$ zu $B$.","h":"Auf welche einfache Matrix kann man jede reguläre Matrix bringen?"},
  {"t":"Für alle $A$, $B$ gilt: $R(A,B)\\Rightarrow \\det A=\\det B$.","a":0,"w":"Vertauschen und Skalieren ändern die Determinante.\nGegenbeispiel: Über $\\R$ sei $A=E$, und $B$ entsteht durch Verdoppeln der ersten Spalte. Dann gilt $R(A,B)$, aber $\\det A=1$ und $\\det B=2$.","h":"Wie ändert sich die Determinante beim Vertauschen und beim Multiplizieren mit $\\lambda$?"}
 ]},
{"id":"p210209-12","src":"Prüfung 9.2.2021 · Frage 12","sec":"7.3",
 "stem":"Auf $K^{n\\times n}$ mit $n\\ge2$ gelte $S(A,B)$ genau dann, wenn $A$ dadurch in $B$ übergeht, dass man wiederholt ein Vielfaches einer Spalte zu einer anderen addiert.",
 "s":[
  {"t":"$S$ ist eine Äquivalenzrelation.","a":1,"w":"Reflexiv: Man addiert das 0-Fache.\nSymmetrisch: Hat man das $\\lambda$-Fache einer Spalte addiert, addiert man danach das $(-\\lambda)$-Fache.\nTransitiv: Man führt die Umformungen hintereinander aus.","h":"Kann man die Umformung rückgängig machen?"},
  {"t":"Für alle $A$, $B$ mit $\\det A\\ne 0$ und $\\det B\\ne 0$ gilt $S(A,B)$.","a":0,"w":"Das Addieren eines Vielfachen einer Spalte zu einer anderen ändert die Determinante nicht. $S(A,B)$ ist also nur möglich, wenn $\\det A=\\det B$ ist.\nGegenbeispiel: Über $\\R$ ist $\\det E=1$ und $\\det(2E)=2^n\\ne1$. Also gilt $S(E,2E)$ nicht.","h":"Ändert diese Umformung die Determinante?"},
  {"t":"Für alle $A$, $B$ gilt: $S(A,B)\\Rightarrow \\det A=\\det B$.","a":1,"w":"Beim Addieren des $\\lambda$-Fachen von Spalte $i$ zu Spalte $j$ kommt zur Determinante nur $\\lambda$ mal eine Determinante mit zwei gleichen Spalten dazu, und die ist 0. Jeder Schritt lässt $\\det$ also gleich.","h":"Was passiert mit der Determinante, wenn man ein Vielfaches einer Spalte zu einer anderen addiert?"}
 ]},
{"id":"p210225-4","src":"Prüfung 25.2.2021 · Frage 4","sec":"7.4","off":0,
 "stem":"Über $\\Q\\colon A\\coloneqq \\m{1&0&1&1&0\\\\0&1&1&1&1\\\\1&1&1&0&0\\\\0&0&0&1&1\\\\1&1&1&1&1}$, $B\\coloneqq \\m{-2&0\\\\1&1}$, $C\\coloneqq \\m{0&0&0\\\\1&0&1\\\\0&1&0}$, $\\varphi_A$, $\\varphi_B$, $\\varphi_C$ die zugehörigen Abbildungen.",
 "s":[
  {"t":"$\\varphi_A$ ist surjektiv.","a":0,"w":"Zeile 3 plus Zeile 4 ist $(1,1,1,0,0)+(0,0,0,1,1)=(1,1,1,1,1)$, und das ist genau Zeile 5. Die Zeilen sind linear abhängig, also ist $\\Rang A\\le4$ und $\\det A=0$. Das Bild von $\\varphi_A$ ist nicht ganz $\\Q^5$.","h":"Suche nach Zeilen, die sich als Summe anderer Zeilen ergeben."},
  {"t":"Es existiert $n\\ge 1$, sodass $\\varphi_C^n$ die Nullabbildung ist.","a":0,"w":"In den Spalten von $C$ stehen die Bilder: $e_2\\mapsto e_3$ und $e_3\\mapsto e_2$. Wendet man $\\varphi_C$ immer wieder an, springt $e_2$ zwischen $e_3$ und $e_2$ hin und her und wird nie 0.","h":"Verfolge, wohin $e_2$ und $e_3$ geschickt werden, wenn man $\\varphi_C$ mehrmals anwendet."},
  {"t":"Es existiert $n\\ge 1$, sodass $\\varphi_B^n$ eine Determinante $\\ge 10000$ hat.","a":1,"w":"$B$ ist eine Dreiecksmatrix mit $\\det B=-2\\cdot1=-2$. Also ist $\\det(B^n)=(-2)^n$. Für gerades $n$ ist das positiv, und für $n=14$ ist es $2^{14}=16384\\ge10000$.","h":"Berechne $\\det B$. Was ist dann $\\det(B^n)$?"}
 ]},
{"id":"p210225-8","src":"Prüfung 25.2.2021 · Frage 8","sec":"7.3","off":0,
 "stem":"Sei $V$ ein Vektorraum über $\\R$ mit $\\dim V=n\\ge2$, $\\Delta$ eine nichttriviale Determinantenform und $s_1,\\dots,s_n\\in V$ verschieden.",
 "s":[
  {"t":"Wenn $\\Delta (s_1,\\dots,s_n)>0$, dann $\\Delta (s_2,\\dots,s_n,s_1)<0$.","a":0,"w":"Um $s_1$ ganz nach hinten zu bringen, braucht man $n-1$ Vertauschungen. Das Vorzeichen ändert sich also nur, wenn $n-1$ ungerade ist.\nGegenbeispiel: Für $n=3$ sind es 2 Vertauschungen. Aus $\\Delta(s_1,s_2,s_3)>0$ folgt $\\Delta(s_2,s_3,s_1)>0$.","h":"Wie viele Vertauschungen sind nötig, um $s_1$ ganz nach hinten zu bringen? Hängt das von $n$ ab?"},
  {"t":"Wenn $\\Delta (s_1,\\dots,s_n)\\ne 0$, dann ist $\\{s_1,\\dots,s_n\\}$ linear unabhängig.","a":1,"w":"Wären die Vektoren linear abhängig, dann wäre einer eine Linearkombination der anderen. Setzt man sie ein, steht in jedem Summanden ein Vektor doppelt, und $\\Delta$ wäre 0. Also müssen sie linear unabhängig sein.","h":"Angenommen, ein Vektor ist Linearkombination der anderen. Setze ihn ein."},
  {"t":"Wenn $\\{s_1,\\dots,s_n\\}$ linear unabhängig ist, dann $\\Delta (s_1,\\dots,s_n)\\ne 0$.","a":1,"w":"$n$ linear unabhängige Vektoren sind in Dimension $n$ eine Basis. Beliebige andere Vektoren kann man in dieser Basis schreiben und wegen der Linearität ausmultiplizieren. Übrig bleiben Werte von $\\Delta$ auf Basisvektoren: 0, wenn einer doppelt vorkommt, sonst $\\pm\\Delta(s_1,\\dots,s_n)$.\nWäre $\\Delta(s_1,\\dots,s_n)=0$, dann wäre $\\Delta$ also überall 0. $\\Delta$ ist aber nichttrivial.","h":"Was wäre, wenn $\\Delta$ auf einer Basis 0 ist?"}
 ]},
{"id":"n7.3-1","src":"Neu · Determinante","sec":"7.3",
 "stem":"Seien $A$, $B\\in K^{n\\times n}$, $\\lambda \\in K$.",
 "s":[
  {"t":"$\\det (A\\cdot B)=\\det A\\cdot \\det B$.","a":1,"w":"Das ist der Multiplikationssatz. Anschaulich: $\\det A$ gibt an, um welchen Faktor $A$ Volumen verändert. Macht man zwei Abbildungen hintereinander, multiplizieren sich die Faktoren.","h":"Probiere zwei Diagonalmatrizen. Was passiert, wenn man zwei Abbildungen hintereinander ausführt?"},
  {"t":"$\\det (A+B)=\\det A+\\det B$.","a":0,"w":"Die Determinante ist linear in jeder einzelnen Spalte, aber nicht in der ganzen Matrix.\nGegenbeispiel: $A=B=E$ mit $n=2$ über $\\R$. Es ist $\\det(2E)=4$, aber $\\det E+\\det E=2$.","h":"Probiere $A=B=E$ mit $n=2$ über $\\R$."},
  {"t":"$\\det (\\lambda A)=\\lambda^n\\cdot \\det A$.","a":1,"w":"In $\\lambda A$ hat jede der $n$ Spalten den Faktor $\\lambda$. Aus jeder Spalte darf man ihn einzeln herausziehen, also insgesamt $n$-mal.","h":"Wie viele Spalten bekommen den Faktor $\\lambda$?"}
 ]},
{"id":"n7.4-1","src":"Neu · Rechenregeln","sec":"7.4",
 "stem":"Sei $A\\in K^{n\\times n}$, $n\\ge 2$.",
 "s":[
  {"t":"Ist $A$ eine Dreiecksmatrix, so ist $\\det A$ das Produkt der Diagonaleinträge.","a":1,"w":"Bei einer oberen Dreiecksmatrix hat die erste Spalte nur oben einen Eintrag. Entwickelt man danach, bleibt dieser Eintrag mal die Determinante der kleineren Dreiecksmatrix. So geht es weiter, bis das Produkt der Diagonale dasteht. Untere Dreiecksmatrizen behandelt man genauso mit der ersten Zeile.","h":"Entwickle nach der Spalte mit nur einem Eintrag."},
  {"t":"$\\det A^T=\\det A$.","a":1,"w":"In der Leibniz-Formel summiert man über alle Permutationen Produkte mit je einem Eintrag aus jeder Zeile und jeder Spalte. Beim Transponieren tauschen Zeilen und Spalten die Rollen. Zu $\\sigma$ gehört dann $\\sigma^{-1}$, und die hat dasselbe Vorzeichen. Die Summe bleibt gleich.","h":"Was passiert beim Transponieren mit den Summanden der Leibniz-Formel?"},
  {"t":"Vertauschen zweier Zeilen ändert die Determinante nicht.","a":0,"w":"Beim Vertauschen zweier Zeilen wechselt das Vorzeichen.\nGegenbeispiel: Über $\\R$ ist $\\det\\m{1&0\\\\0&1}=1$, aber $\\det\\m{0&1\\\\1&0}=-1$. Nur in Charakteristik 2 merkt man das nicht, weil dort $-1=1$ ist.","h":"Vergleiche $\\m{1&0\\\\0&1}$ und $\\m{0&1\\\\1&0}$ über $\\R$."}
 ]}
);
MC.push(
{"id":"m7.3-1","sec":"7.3","q":"Sei $A\\in\\R^{3\\times3}$ mit $\\det A=5$. Was ist $\\det(2A)$?","o":["10","15","30","40"],"c":[3],"h":"Jede der 3 Spalten bekommt den Faktor 2.","w":"In $2A$ hat jede der 3 Spalten den Faktor 2. Jeder darf einzeln herausgezogen werden: $\\det(2A)=2^3\\cdot5=40$."},
{"id":"m7.4-1","sec":"7.4","q":"Was ist $\\det\\m{2&1\\\\3&4}$?","o":["5","11","$-5$","8"],"c":[0],"h":"Bei $2\\times2$ gilt $ad-bc$.","w":"$\\det\\m{a&b\\\\c&d}=ad-bc$, hier also $2\\cdot4-1\\cdot3=5$."},
{"id":"m2-7.3-1","sec":"7.3","q":"Sei $A\\in\\R^{2\\times2}$ mit $\\det A=3$. Was ist $\\det(A^{-1})$?","o":["$1/3$","3","$-3$","9"],"c":[0],"h":"Wende den Multiplikationssatz auf $A\\cdot A^{-1}=E$ an.","w":"Aus $A\\cdot A^{-1}=E$ folgt $\\det A\\cdot\\det A^{-1}=1$. Also ist $\\det A^{-1}=\\frac13$."},
{"id":"m2-7.4-1","sec":"7.4","q":"Was ist $\\det\\m{1&2&3\\\\0&4&5\\\\0&0&6}$?","o":["24","6","0","15"],"c":[0],"h":"Bei Dreiecksmatrizen zählt nur die Diagonale.","w":"Bei einer Dreiecksmatrix ist die Determinante das Produkt der Diagonale: $1\\cdot4\\cdot6=24$."},
{"id":"m2-7.4-2","sec":"7.4","q":"Was ist $\\det\\m{1&2\\\\2&4}$?","o":["0","8","$-2$","2"],"c":[0],"h":"Bei $2\\times2$ gilt $ad-bc$.","w":"$ad-bc=1\\cdot4-2\\cdot2=0$. Das sieht man auch daran, dass Zeile 2 das Doppelte von Zeile 1 ist."}
);
