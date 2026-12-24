# Morceaux A Travailler

## Notation abc
* X: Reference number (required to start a tune, e.g., X:1).
* M: Meter / time signature
* L: Default unit note length (1/4)
* Q: Tempo
* K: Key signature 
* "C" chord letter on top of the score.  
* (C D E) represents the octave starting at Middle C (C4): 1/4 notes. (c d e) represents the octave above (C5).
* Commas (,) drop a note by an octave (C,), and apostrophes (') raise it (c').
* Numbers multiply the default length (C2 doubles the length; C/2 or C/ halves it).
* ^ before a note for a sharp (^F), _ for a flat (_B), and = for a natural (=F).
* square brackets ([CEG]), place chord
* z = Rest for one default unit length - Z = One full measure of visible silence

## B.E. King: "Stand by me"

Many common arrangements sit in A major around 118–120 BPM in 4/4, though some published editions list B♭ major or C major. 

The Chord progression:

| I | IV | I | vi | IV | V |
|---|----|---|----|----|---|
|G | C | G | Em | C | D |


```abc
X:1
T:Stand by Me
M:4/4
L:1/4
Q:1/4=120
%%staves {1 2}
V:1 clef=treble
V:2 clef=bass
K:A
% --- Verse (Bars 1-8) ---
[V:1] "A" E2 G2 A2 E2 | "A" G4 z4 | "F#m" E2 G2 A2 E2 | "F#m" G4 z4 |
w: When the night has come, and the land is dark,
[V:2] [A,,E,A,]8 | [A,,E,A,]8 | [F,,C,F,]8 | [F,,C,F,]8 |
% --- Verse Part 2 (Bars 9-16) ---
[V:1] "D" F2 E2 D2 F2 | "E" E4 z4 | 
w: and the moon is the on-ly light we'll see.
[V:2] [D,,A,,D,]8 | [E,,B,,E,]8 | 
% --- Verse Part 3 / Pre-Chorus (Bars 17-24) ---
[V:1] "A" A4 z2 E2 | "A" A2 G2 E2 A2- | "A" A2 z2 z2 E2 | "F#m" A2 G2 E2 A2- |
w:  * No I won't be a-fraid, no I won't be a-fraid,
[V:2] [A,,E,A,]8 | [A,,E,A,]8 | [A,,E,A,]8 | [F,,C,F,]8 |
% Verse Part 4 / Pre-Chorus (Bars 25-32) ---
[V:1] "F#m" A2 z2 z2 E2 | "D" F2 E2 D2 F2 | "E" E4 C2 B,2 | "A" A,8- | A,4 z4 |
w: fraid Just as long as you stand, stand by me.
[V:2] [F,,C,F,]8 | [D,,A,,D,]8 | [E,,B,,E,]8 | [A,,E,A,]8 | [A,,E,A,]8 |
% --- Chorus (Bars 33-40) ---
[V:1] "A" c2 c2 A2 E2 | "A" c2 c2 A4 | "F#m" A2 A2 F2 E2 | "F#m" A4 z4 |
w: So dar-ling, dar-ling, stand by me, oh stand by me.
[V:2] [A,,E,A,]8 | [A,,E,A,]8 | [F,,C,F,]8 | [F,,C,F,]8 |
%
[V:1] "D" F2 F2 "E" E2 D2 | "E" E4 C2 B,2 | "A" A,8- | A,4 z4 |]
w: Oh stand, stand by me, stand by me.
[V:2] [D,,A,,D,]4 [E,,B,,E,]4 | [E,,B,,E,]8 | [A,,E,A,]8 | [A,,E,A,]8 |]
```
 
**Iconic Syncopated Bassline (The Classic Riff):** If you want the rhythmic feel of the original track, this is the standard left-hand bass pattern:

```abc
X:1
T:Stand by Me (Left Hand - Block Chords)
M:4/4
L:1/4
Q:1/4=120
K:A clef=bass
"A" A,,3 E, A,,2 G,,2 | "A" A,,3 E, A,,2 G,,2 | "F#m" F,,3 C, F,,2 E,,2 | "F#m" F,,3 C, F,,2 E,,2 |
"D" D,,3 A,, D,,2 D,,2 | "E" E,,3 B,, E,,2 G,,2 | "A" A,,3 E, A,,2 G,,2 | "A" A,
```

```abc

```

## Mélodie Interstellar à l'oreille
*Chercher fondamentale, mélodie puis accord.*

* **Fondamentale :** `F` `G` `A` `G`
* **Mélodie :** 
  `A E A A E A | B E B B E B | C E C C E E | D E D D E | B A`

> *Note :* `E` se joue avec la mélodie avant chaque note : `E A`, `E E`, `E A`, `E A`, `E E`, `E A`, `E B`...

### Étapes d'apprentissage :

1. **Jouer la mélodie simplifiée :**
   * `A` puis `E` (x2)
   * puis `B` — `E` (x2)
   * `C` — `E` (x2)
   * `D` — `E` (x2)
   * `B A`
   * *Puis doubler la note du bas :* `A E` $\rightarrow$ `A A E`

2. **Ajouter la basse** avec la 1ère note de la mélodie.
   * Doubler la basse `F`, `G`, `Am`, `G` (on peut jouer la quinte).
   * Jouer les 2 mains ensemble.

3. **Mélodie complète** avec le `E`.

4. **Jouer les 2 mains ensemble.**

5. **Changer le rythme main gauche** aligné avec la note basse (`A`, `B`, `C`, `D`).

## Bob Marley 'No woman no cry"

Uses the signature C - G/B - Am - F turnaround and C - F - C - G chorus cadence.

```abc
X:1
M:4/4
L:1/8
Q:1/4=80
K:C
P:Chorus
"C"z2 EG "G/B"A2 G2 | "Am"E3 C "F"D2 C2 | "C"z2 EG "F"A2 G2 | "C"E4 "G"z4 :|
w: No wo-man, no cry. No wo-man, no cry.
w: No wo-man, no cry. No wo-man, no cry.
P:Verse
"G"z4 z2 GG | "C"G2 EE "G/B"E2 DD | "Am"C2 CC "F"C2 z2 |
w: Said, said, said I re-mem-ber when we used to sit
"C"z2 EE "G/B"E2 DD | "Am"C2 CC "F"C2 zC |
w: In the go-vern-ment yard in Trench-town.
"C"E2 EE "G/B"E2 DD | "Am"C2 CC "F"C2 zC |
w: O-ba, ob-ser-ving the hy-po-crites
"C"E2 EE "G/B"E2 DD | "Am"C2 CC "F"C2 z2 |
w: As they would min-gle with the good peo-ple we meet.
%
"C"E2 EE "G/B"E2 DD | "Am"C2 CC "F"C2 z2 |
w: Good friends we have, oh, good friends we've lost
"C"E2 EE "G/B"E2 D2 | "Am"C4 "F"z4 |
w: A-long the way.
"C"z2 EE "G/B"E2 DD | "Am"C2 CC "F"C2 z2 |
w: In this great fu-ture, you can't for-get your past,
"C"z2 EE "G/B"E2 DD | "Am"C2 C2 "F"z4 |]
w: So dry your tears, I say.
```


[>> Back to index](./index.md)