// Kapitel 5: Aufgaben (Wahr/Falsch) und Multiple Choice. Format siehe README.
AUFGABEN.push(
{"id":"p250307-5","src":"Prüfung 7.3.2025 · Frage 5","sec":"5.3",
 "stem":"Sei $V$ ein Vektorraum und $U$ ein Unterraum.",
 "s":[
  {"t":"Ist $\\dim U$ unendlich, so ist die Dimension des Faktorraumes $V/U$ endlich.","a":0,"w":"Der Faktorraum $V/U$ ist so groß wie ein Komplement von $U$, und das kann auch bei unendlichdimensionalem $U$ unendlichdimensional sein.\nGegenbeispiel: $V$ habe die Basis $b_1,b_2,b_3,\\dots$ und $U=[b_2,b_4,b_6,\\dots]$. Dann ist $[b_1,b_3,b_5,\\dots]$ ein Komplement mit unendlicher Dimension.","h":"$V/U$ ist so groß wie ein Komplement von $U$. Kann das auch unendlichdimensional sein?"},
  {"t":"Ist $\\dim V=n$ und $\\dim U=k$, so ist $\\dim V/U=n^k$.","a":0,"w":"Beim Faktorraum wird subtrahiert: $\\dim V/U=n-k$.\nGegenbeispiel: $n=3$ und $k=2$. Dann ist $\\dim V/U=1$ und nicht $3^2=9$.","h":"Probiere $n=3$ und $k=2$."},
  {"t":"Ist $\\dim V=n$ und $\\dim U=k$, so ist $\\dim V/U=n-k$.","a":1,"w":"Ergänze eine Basis von $U$ mit $n-k$ Vektoren zu einer Basis von $V$. Die Nebenklassen dieser $n-k$ Vektoren sind eine Basis von $V/U$, denn die Vektoren aus $U$ werden dort zu 0.","h":"Ergänze eine Basis von $U$ zu einer Basis von $V$. Wie viele Vektoren kommen dazu?"}
 ]},
{"id":"p210209-14","src":"Prüfung 9.2.2021 · Frage 14","sec":"5.3",
 "stem":"Sei $A$ eine Nebenklasse eines Unterraumes $U$ von $V\\;\\allowbreak (A=x_0+U)$.",
 "s":[
  {"t":"Für alle $x,y,z\\in A$ gilt $x-y+z\\in A$.","a":1,"w":"Schreibe $x=x_0+u_1$, $y=x_0+u_2$, $z=x_0+u_3$ mit $u_i\\in U$. Dann ist $x-y+z=x_0+(u_1-u_2+u_3)$, und die Klammer liegt in $U$. Es bleibt genau ein $x_0$ übrig, weil $1-1+1=1$ ist.","h":"Schreibe $x,y,z$ als $x_0$ plus einen Vektor aus $U$. Wie oft bleibt $x_0$ übrig?"},
  {"t":"Ist $K=\\Z_5$ und $x,y,z\\in A$, so ist $2x+2y+2z\\in A$.","a":1,"w":"Schreibe $x,y,z$ als $x_0$ plus einen Vektor aus $U$. Dann ist $2x+2y+2z=6x_0+u$ mit einem $u\\in U$. In $\\Z_5$ ist $6=1$, also bleibt $x_0+u\\in A$.","h":"Schreibe $x,y,z$ als $x_0$ plus einen Vektor aus $U$. Wie oft kommt $x_0$ vor, gerechnet in $\\Z_5$?"},
  {"t":"Für alle $x,y,z\\in A$ gilt $x+y+z\\in A$.","a":0,"w":"Bei $x+y+z$ kommt $x_0$ dreimal vor statt einmal.\nGegenbeispiel: $V=\\R^2$ und $A=e_1+[e_2]$, das sind die Vektoren mit erster Komponente 1. Die Summe von drei solchen Vektoren hat erste Komponente 3.","h":"Schreibe $x,y,z$ als $x_0$ plus einen Vektor aus $U$. Wie oft kommt $x_0$ vor?"}
 ]},
{"id":"n5.3-1","src":"Neu · Faktorraum","sec":"5.3",
 "stem":"Sei $U$ ein Unterraum von $V$ und $\\pi \\colon V\\to V/U$, $v\\mapsto v+U$.",
 "s":[
  {"t":"$v+U=w+U\\Leftrightarrow v-w\\in U$.","a":1,"w":"$v+U=w+U$ heißt, dass $v$ in $w+U$ liegt, also $v=w+u$ mit $u\\in U$. Das ist dasselbe wie $v-w\\in U$. Umgekehrt ergibt $v-w\\in U$ dieselbe verschobene Menge.","h":"Was heißt es, dass $v$ in $w+U$ liegt?"},
  {"t":"$\\pi$ ist surjektiv und hat den Kern $U$.","a":1,"w":"Jedes Element von $V/U$ hat die Form $v+U=\\pi(v)$, also ist $\\pi$ surjektiv. Die Null von $V/U$ ist $0+U=U$. Es ist $\\pi(v)=U$ genau dann, wenn $v\\in U$ ist. Also ist der Kern $U$.","h":"Welche Nebenklasse ist die Null von $V/U$?"},
  {"t":"$V/\\{0\\}$ ist der Nullraum.","a":0,"w":"Teilt man nur $\\{0\\}$ heraus, wird nichts zusammengefasst. Die Nebenklassen sind $v+\\{0\\}=\\{v\\}$, also eine für jeden Vektor. Daher ist $V/\\{0\\}\\cong V$. Der Nullraum ist $V/V$.","h":"Wie sehen die Nebenklassen $v+\\{0\\}$ aus?"}
 ]}
);
MC.push(
{"id":"m5.3-1","sec":"5.3","q":"Sei $U\\subseteq\\R^5$ ein Unterraum mit $\\dim U=2$. Was ist $\\dim(\\R^5/U)$?","o":["2","3","5","7"],"c":[1],"h":"Die Dimension des Faktorraums ist $\\dim V-\\dim U$.","w":"Beim Faktorraum zieht man die Dimensionen voneinander ab: $\\dim\\R^5/U=5-2=3$."},
{"id":"m2-5.3-1","sec":"5.3","q":"Sei $D\\subseteq K^{n\\times n}$ der Unterraum der Diagonalmatrizen. Was ist $\\dim(K^{n\\times n}/D)$?","o":["$n^2-n$","$n$","$n^2$","0"],"c":[0],"h":"Die Dimension des Faktorraums ist $\\dim V-\\dim U$.","w":"Der Raum aller Matrizen hat Dimension $n^2$, die Diagonalmatrizen haben Dimension $n$. Beim Faktorraum zieht man ab: $n^2-n$."}
);
