---
title: "Tester l'accessibilité d'une application TV"
abstract: "Description des principaux outils et méthodes de tests pour évaluer rapidement l'accessibilité d'une application TV"
titleBeforeTag: true
date: "2026-12-22"
tags:
  - beginner
---
Les TV connectées sont de plus en plus présentes dans les foyers et les applications proposées par les éditeurs deviennent désormais un passage obligé pour accéder aux contenus vidéos (TV en direct, programmes en replay, plateformes de streaming, etc.). Il est donc crucial que ces applications soient accessibles au plus grand nombre.

## La norme européenne EN 301 549

La [norme européenne EN 301 549 (version actuelle v4.1.1)](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf) décrit les exigences d'accessibilité pour les produits et services numériques tels que les contenus Web, les applications mobiles mais aussi les produits de télévision numérique.

L'accessibilité des produits et services TV est notamment encadrée par les chapitres 5 à 8 couvrant les exigences génériques et hors du périmètre applicatif (communications bidirectionnelles, sous-titrages, audio-description et produits hardware).

Le chapitre 11 "Non-web software" couvre les exigences spécifiques aux interfaces TV en lien avec les recommandations WCAG 2.2, c'est ce sujet que nous abordons dans cet article.

Enfin, le [rapport technique ETSI TR 104 060](https://www.etsi.org/deliver/etsi_tr/104000_104099/104060/01.02.01_60/tr_104060v010201p.pdf) permet de compléter et d'expliquer l'application des exigences d'accessibilité de la norme EN 301 549 aux produits et services TV.

La suite de cet article ne présente pas l'exhaustivité des critères à respecter, mais une sélection de tests dits "incontournables" qui permettent d'identifier rapidement les principales erreurs d'accessibilité dans une application TV.

## Les incontournables

### Donner des titres aux écrans et aux rubriques
Les titres et entêtes permettent de comprendre le contexte et l'organisation des contenus.

Les éléments textuels servant d'entêtes doivent être restitués comme tels par le lecteur d'écran. Par exemple, une liste de films classés par catégorie dont chacune sera précédée d'un entête "Nouveautés", "Comédies", "Thriller", etc. 

Selon les cas, un écran peut ne pas avoir de titre principal visible (par exemple un écran d'accueil avec un menu de navigation placé en haut). Toutefois, il est important qu'un titre masqué ou un élément distinctif de la page soit restitué au lecteur d'écran afin d'aider les personnes malvoyantes ou non-voyantes à comprendre le contexte de l'écran affiché.


### S'assurer que seules les images informatives sont restituées
Les images informatives doivent être restituées si le texte à proximité ne reprend pas l'information utile : par exemple des logos de chaines ou des affiches de films.
Les éléments non textuels dits "décoratifs" doivent être ignorés pour ne pas surcharger inutilement la vocalisation.


### Assurer un contraste suffisamment élevé entre les contenus informatifs et leur arrière-plan
Le contraste des éléments textuels et non textuels est important pour assurer une bonne lisibilité des contenus. Les mêmes règles que pour le web ou mobile s'appliquent : ratio de contraste au moins de 4.5:1 pour les textes de taille standard et 3:1 pour les grands textes ou éléments non textuels.


### S'assurer que l'information est transmise par un autre moyen que la couleur
Lorsque de la couleur est utilisée pour transmettre une information, un autre moyen visuel doit être proposé pour obtenir la même information. Par exemple : pour un film, l'affichage d'une note sous forme d'étoiles (pleines ou vides) doit être identifiable en dehors de la couleur, cela peut se faire par un contour différent sur les étoiles mais aussi par un contraste bien distinct entre les états plein/vide.

### Permettre l'utilisation de l'application au clavier
Pour les personnes ayant des difficultés à utiliser la télécommande, il est en général possible de connecter un clavier à la TV (filaire ou bluetooth). Il doit alors être possible de naviguer uniquement avec les touches de navigation et d'interaction classiques telles que les flèches directionnelles, les touches <kbd>TAB</kbd> ou <kbd>SHIFT+TAB</kbd>, <kbd>Echap</kbd>, <kbd>Entrée</kbd> ou <kbd>Espace</kbd>. 

### Permettre l'agrandissement des textes
Si le système d'exploitation le permet, activez l'agrandissement de texte et vérifier que celui-ci s'applique correctement à l'application testée.

### Permettre le contrôle des animations
Les animations sont fréquentes dans les environnements TV : carrousels avec défilement automatique, lancement d'une vidéo dès la prise de focus sur une vignette, etc.
Certaines personnes peuvent être très gênées par ces animations non sollicitées. C'est pourquoi, ce type de contenus doit être contrôlable : par exemple à l'aide d'un bouton pause à proximité ou un paramètre activable dans l'application pour empêcher les animations automatiques.

### S'assurer que toutes les fonctionnalités sont disponibles au lecteur d'écran
Rien à ajouter, tout ce qui est faisable avec une télécommande doit être réalisable en naviguant avec un lecteur d'écran.

### S'assurer que tous les contenus informatifs et composants interactifs sont restitués de manière pertinente par le lecteur d'écran
Les contenus informatifs représentent généralement les éléments non interactifs (en général les textes) décrivant les programmes, les films, les séries, etc. Contrairement au web ou au mobile, le lecteur d'écran ne passe pas forcément sur ces textes, il faut donc s'assurer qu'une alternative est mise en place pour restituer tout de même l'information essentielle.

Pour les composants interactifs, on va vérifier la présence du "nom accessible", de la même manière qu'on le ferait sur le web ou mobile. Mais on vérifiera aussi la pertinence de ce nom. Par exemple, dans un catalogue de vidéos à la demande, chaque film possède un bouton "Acheter", pour éviter les confusions il sera nécessaire de compléter le nom du bouton avec le nom du film associé ("Acheter Jurassic Park").

### S'assurer que le lecteur d'écran restitue les contenus dans un ordre logique
Il est important que l'ordre de lecture soit logique et compréhensible pour permettre aux personnes qui ne voient pas, ou voient mal, de comprendre l'organisation de l'écran et les informations présentées. Par exemple, le titre d'un film devra être restitué avant son résumé.

### S'assurer que d'autres aides techniques sont compatibles avec l'application
Selon le matériel sur lequel est installée l'application, il sera nécessaire de vérifier la compatibilité des aides techniques autres que le lecteur d'écran. Sur Android, il existe notamment la fonctionnalité "Switch Access" permettant de naviguer avec un contacteur, sur Samsung le "contrôle vocal" doit permettre de naviguer à la voix.

## Conclusion
Tout comme les contenus web et mobile, les applications TV se doivent de respecter la norme européenne en matière d'accessibilité numérique. Pour initier une démarche d'accessibilité, une première étape possible est d'identifier les principaux points bloquants ou impactants pour les utilisateurs en situation de handicap. 
Notre [référentiel de tests "incontournables"](../../tv/checklist-incontournables/) peut vous aider dans cette démarche.