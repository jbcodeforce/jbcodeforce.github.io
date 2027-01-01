# Music notes

## Base

* Legato: on laisse le doigt sur la touche
* Staccato: on leve le doigt vite.

### Cercle de quintes

Le cycle des quintes est un outil visuel fondamental en musique qui organise les 12 tonalités chromatiques selon des intervalles de quintes justes (7 demi-tons). Il permet de comprendre rapidement les relations entre les gammes, les accords et les armures (dièses et bémols).

<figure markdown='span'>
![](./images/cercle_quite.png)
</figure>

* En haut (12h) : On trouve Do majeur (C) et son relatif mineur La mineur (Am) (0 dièse, 0 bémol). Note : C'est la tonalité utilisée dans le morceau Interstellar 
* Sens horaire (vers la droite) : On avance de quinte en quinte (C -> G -> D -> A -> E -> B -> F#). À chaque étape, on ajoute un dièse (#) à l'armure.
* Sens anti-horaire (vers la gauche) : On descend de quinte en quinte, ce qui équivaut à monter de quarte en quarte (C -> F -> Bb -> Eb -> Ab -> Db -> Gb). À chaque étape, on ajoute un bémol (b) à l'armure.

2. **Utilité pratique au piano:** Trouver les altérations d'une gamme : Permet de savoir immédiatement combien de touches noires jouer pour n'importe quelle gamme majeure ou mineure.

* Identifier les relatifs mineurs: Chaque tonalité majeure (cercle extérieur) possède une gamme relative mineure (cercle intérieur) qui partage exactement les mêmes notes (ex. : C majeur et Am, ou F majeur et Dm).
* Composer et accompagner à l'oreille : Les accords voisins sur le cycle sonnent très naturellement ensemble. Par exemple, autour de C, on trouve F (à gauche) et G (à droite), qui sont les accords principaux de nombreux morceaux (comme F - G - Am dans Interstellar).

### Gammes
* Gamme majeure: 1 ton, 1 ton, 1/2 ton, 1 ton, 1 ton, 1 ton, 1/2 ton
* La gamme naturelle mineure se retrouve a partir de la gamme majeure, et en partant de la 6ieme note de cette gamme. ex: C -> A 6ieme note.
* Gamme Pentotonique: 1,2,3,5,6 notes de la gamme

#### Exercises

* Jouer la quinte à la main gauche : Comme mentionné à l'étape 2, la quinte d'une note (la note suivante dans le sens horaire du cycle, par exemple C pour F, ou D pour G) offre un soutien harmonique très stable et ouvert pour enrichir la basse.

* Travailler toutes les gammes en allant vers la droite du cercle de quinte.

| Gamme | MD | MG | ensemble |
| ----- |---- | ---- | ----- | 
| C major- toutes les notes blanches | | | |
| G major |	| | |
| D major |	| | |
| A major |	| | |
| E major |	| | |
| B major |	| | |
| F#  |	| | |

* Intervals: MD pas necessairement en progression, mais passe d'un interval a' un autre. 60 BPM

```abc
X:1
T:Intervals: D-Major
M:3/4
L:1/4
K:Am
[CD] [CE] [CF] | [CG] [CA] [CB] |]
w: Major~2nd Major~3nd Perfect~4th Perfect~5th Major~6th Major~7th
```


```abc
X:1
T:Intervals : D-Minor
M:3/4
L:1/4
K:Am
[C_D] [C_E] [C^F] | [C_A] [C_B] |]
w: Minor~2nd Minor~3nd Augmented~4th Minor~6th Minor~7th
```

### Accords

Un accord musical se construit en empilant des notes espacées par des intervalles de tierces (une note sur deux dans une gamme) au-dessus d'une note de départ appelée la fondamentale.

* Pour bâtir une triade, on prend une gamme et on empile trois notes: fondamentale, tierce, quinte.

| Type d'accord	| Structure (en demi-tons)| Exemple en Do (C)	| Sonorité |
|:---|:---|:---|:---|
| Majeur | Tierce majeure (+4) + Tierce mineure (+3)  | Do – Mi – Sol	| Joyeux, lumineux, stable |
| Mineur | Tierce mineure (+3) + Tierce majeure (+4) | Do – Mi♭ – Sol | Mélancolique, doux, sérieux |
| Diminué | Tierce mineure (+3) + Tierce mineure (+3) | Do – Mi♭ – Sol♭ | Tendu, instable, dramatique |
| Augmenté | Tierce majeure (+4) + Tierce majeure (+4) | Do – Mi – Sol♯ | Flottant, mystérieux, suspendu |


* Les accords de 7e: Do – Mi – Sol – Si pour un Cmaj7, ou Do – Mi – Sol – Si♭ pour un C7.
* On passe d'un accord majeur a' un mineur en diminuant la tierce d'un demi ton.
* Dans un accord, si la quinte est en bemol, d'accord est diminue. noté dim ou avec un petit cercle °
* Un accord augmente lorsque la quinte est en Dieze.


```abc
X:1
T:Construction des accords en Do
M:3/4
L:1/2
K:C
"C"[CEG] "Cm"[C_EG] "Cdim"[C_E_G] | "Caug"[CE^G]  "Cdim7"[C_E_G__B] |]
```

 * Pour les renversements : On garde les mêmes notes, mais on change la note la plus grave: 1er renversement = tierce en premier. 2iem renversement = quinte en premier. L'objectif est de limiter le mouvement des mains entre accords.
```abc
X:1
T:Renversements d'accord -60BPM
M:3/4
L:1/2
K:C
"C"[CEG] "C/E"[EGC'] | "C/G"[GC'E'] | "Cm" [C_EG] "Cm/Eb" [_EGC'] "Cm/Gb" [GC'_E']|]
w: ~ 1st~inv 2nd~inv ~ 1st~inv 2nd~inv
```

* Travailler sur chacun des accords

* Un accord diminué s'enchaîne le plus efficacement comme accord de passage chromatique : placez-le un demi-ton en dessous de l'accord cible pour créer une tension qui se résout naturellement en montant.

* En tonalité de Sol (G) : G → G♯dim7 → Am7 (la basse monte : Sol → Sol♯ → La).
* Autre classique en Sol : Am7 → A♯dim7 → Bm7 (la basse monte : La → La♯ → Si).

```abc
X:1
T:Enchainement d'accords diminues en Sol
M:4/4
L:1/2
K:G
"G"[GBd] "G#dim7"[^GBdf] | "Am7"[Aceg] "D7"[cdfa] | "F#dim"[FAc] "G"[GBd] |]
```

### Tonalite

Un morceau de musique est organize autour d'une note / root de la gamme = la tonique. Chaque note et accord ont un role de stabilite du ton entre les accords.

> Tonality is essentially a hierarchy of "rest" and "movement," and chords are the main way that hierarchy gets expressed.

Tonality starts with a scale, which generates a chord family. 

### Tonalite Majeure

Example: C major. Stack thirds on each of its seven notes and you get the **diatonic chords**:

| Degree |	 C major Chord | Notes| A Chord | Notes |
|------- | ----- | ---- |---- |---- |
| I	    | C major | C–E–G | A | A-C#-E | 
| ii    | D minor | D–F–A | Bm | B-D-F#|
| iii   | E minor |	E–G–B | C#m | C#-E-G# |
| IV    | F major |	F–A–C | D |D-F#-A |
| V     | G major |	G–B–D | E | E-G#-B|
| vi    | A minor |	A–C–E | F#m | F#-A-C#|
| VII˚  | Bdim    | B-D-F | G#˚ | G#-B-D |

Un accord en C majeur est `iii` en A mineur, un `IV` en G majeur, ...


```abc
X:1
T:D Major Diatonic Chords
M:4/4
L:1/4
K:C clef=bass
"C"[C,E,G,] "Dm"[D,F,A,] "Em"[E,G,B,] "F"[F,A,C] | "G" [G,B,D] "Am"[A,CE] "B˚"[B,DF] |]
w:  I ii iii IV V vi vii˚
```

**Common progressions:**

* I – IV – V – I (authentic cadence, the backbone of tonal music)
* I – vi – IV – V (the '50s doo-wop / "standards" loop). [G – Em – C – D]
* ii – V – I (the jazz basic)
* I – vi – ii – V (the 3–6–2–5 cycle)
* I – V – vi – IV (Pop / Folk staple) (let it be): [G – D – Em – C]
* IV – iii – ii – I  (Jazzier / Neo-soul)  [Cmaj7 – Bm7 – Am7 – Gmaj7]
* vi – IV – I – V.  Ballad / Soulful: (Em – C – G – D)


```abc
X:1
T:G Major Diatonic Chords
M:4/4
Q:60
L:1/4
K:G
"G"[GBd] "Am"[Ace] "Bm"[Bdf] "C"[ceg] | "D"[dfa] "Em"[egb] "F#dim"[fac'] "G"[GBd] |]
w:  I ii iii IV V vi vii˚
```

### Tonalite Mineure

To build the 7 diatonic triads in a natural minor key, stack every other note (in thirds) from the minor scale

| Degree |	Chord |	Notes|
|-------- | ----- | ---- |
| i	    | A minor |	A–C–E, C-E-A |
| IIo    | Bdim | B-D–F, D-F-B |
| III   | C major | C–E–G, G-C-E |
| iv    | Dm |	D-F-A |
| v     | Em |	E-G–B |
| VI    | F |	F-A–C, C-F-A |
| VII    | G |	G–B–D, D-G-B |


Toutes les touches blanches du piano.

```abc
X:1
T:A Natural Minor Diatonic Triads
M:4/4
L:1/4
K:Am
"i (Am)" [ACE] "ii° (Bdim)" [BDF] "III (C)" [CEG] "iv (Dm)" [DFA] "v (Em)" [EGB] "VI (F)" [FAC] "VII (G)" [GBD] |]
```

## Rythmes

Entrainement different rythmes with different tonalitees:

* Stand by me:  C C Am Am | F G C C 
* Let it Be: C G Am F | C G F C

### Simple

* Chaque Chord MD a la noire. MG: root note

|    | 1    | 2    | 3    | 4    |
| :---|:------|:------|:------|:------|
| MD |<progress value="100" max="100" style="width: 100%;"></progress> | <progress value="100" max="100" style="width: 100%;"></progress>  | <progress value="100" max="100" style="width: 100%;"></progress>  | <progress value="100" max="100" style="width: 100%;"></progress>  |
| MG | <progress value="100" max="100" style="width: 100%;"></progress> | | ||

* 2 MD; 1 root note MG

|    | 1    | 2    | 3    | 4    |
| :---|:------|:------|:------|:------|
| MD |<progress value="100" max="100" style="width: 100%;"></progress> |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  |
| MG | <progress value="100" max="100" style="width: 100%;"></progress> | | ||

* Valse: compter en ternaire: 1,2,3

|    | 1    | 2    | 3    |
| :---|:------|:------|:------|
| MD |<progress value="100" max="100" style="width: 100%;"></progress> | <progress value="100" max="100" style="width: 100%;"></progress>  | <progress value="100" max="100" style="width: 100%;"></progress>  |
| MG | <progress value="100" max="100" style="width: 100%;"></progress> | | ||

### Balade

|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  | <progress value="100" max="100" style="width: 100%;"></progress> |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  |  <progress value="100" max="100" style="width: 100%;"></progress>  | | <progress value="100" max="100" style="width: 100%;"></progress>  | |
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |  |  | <progress value="100" max="100" style="width: 100%;"></progress> | | | | |

* Balade Inversee:

|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  | <progress value="100" max="100" style="width: 100%;"></progress> |  | |  <progress value="100" max="100" style="width: 100%;"></progress>  |   | | | |
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |   | <progress value="100" max="100" style="width: 100%;"></progress>  |  |  <progress value="100" max="100" style="width: 100%;"></progress>  | | <progress value="100" max="100" style="width: 100%;"></progress>  | |

* Ballade 2:

|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  | <progress value="100" max="100" style="width: 100%;"></progress> |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  |  <progress value="100" max="100" style="width: 100%;"></progress>  | | <progress value="100" max="100" style="width: 100%;"></progress>  | |
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |  |  | <progress value="100" max="100" style="width: 100%;"></progress> |<progress value="100" max="100" style="width: 100%;"></progress>  | | | <progress value="100" max="100" style="width: 100%;"></progress> |


### Balancier

|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  |     | <progress value="100" max="100" style="width: 100%;"></progress> |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  |  <progress value="100" max="100" style="width: 100%;"></progress>  | | <progress value="100" max="100" style="width: 100%;"></progress>  | 
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  | <progress value="100" max="100" style="width: 100%;"></progress> | | <progress value="100" max="100" style="width: 100%;"></progress>  | |


### Groove

|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  |     |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  | | |  <progress value="100" max="100" style="width: 100%;"></progress>  | |  
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |  |  |  | |  <progress value="100" max="100" style="width: 100%;"></progress> | | |

### Reggae

|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  |     |  | <progress value="100" max="100" style="width: 100%;"></progress>  |  | | |  <progress value="100" max="100" style="width: 100%;"></progress>  | <progress value="100" max="100" style="width: 100%;"></progress>  |  
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |  |  |  | |  <progress value="100" max="100" style="width: 100%;"></progress> | | |



|     | 1   | et | 2   | et  | 3   | et | 4  |et   |
| :---|:----|:---|:----|:----|:----|:---|:---|:--- |
| MD  |     |  | `███░███`|  | | |   `███████`|  
| MG  | <progress value="100" max="100" style="width: 100%;"></progress> |  |  |  | |  <progress value="100" max="100" style="width: 100%;"></progress> | | |


## Arpege

* Jouer a' la main droite, les notes d'un accord une par une avec les schemas:
    * B M H M
    * H M B M
    * H B M B
* Prendre les sequences d'accord: accord plaque main gauche, arpege main droite 
    * Stand by me:  
        - MG: C       C  Am Am | F         G       C C
        - MD: C,E,G,C -  A,C,E,A | F,A,C,F G,B,D,G 
    * Let it Be: 
        -MG: C G Am F | C G F C

## Note de Passage

Quand on joue les accords en main droite, on ajoute une note, dans la gamme jouee, apres l'accord, pour faciliter la transition.

On joue pedale droite pour le transfer entre accords

## Planning exercises

Cibler 3 parties par session. Une session par jour.

1. [Independance des mains](./independence_main.md)
1. [Arpeges](#arpege)
1. [Gammes](#exercises)
1. [Rythmes](#rythmes)
1. [Morceaux a' travailler](morceaux.md)

### >> [Impro](./improvisation.md)