// Historias de Josue a Ester. Como se escriben: ver teatro.js
grupo('Josué y los jueces');
historia('josue', 'Esfuérzate y sé valiente', 'JOS 1:1-18', '¿Para qué necesitas ser valiente esta semana?', 'Josué=guerrero; oficiales/ellos=guerrero*2; Rubenitas=hombre*3', `
1:1 rio | Josué@-1.1,.7 | | luz
1:10 campamento | Josué@-1.3,.7, oficiales@1.2,.7, Rubenitas@2.9,.6`);
historia('rahab', 'Rahab y los espías', 'JOS 2:1-24', '¿Te atreves a hacer lo correcto aunque sea arriesgado?', 'Josué=guerrero; espías/hombres/ellos=joven*2; Rahab/mujer/ella=mujer; rey=rey', `
2:1 campamento | Josué@-1.4,.7, espías@1.1,.7 |
2:2 ciudad | rey@-1.6,.7, Rahab@1.6,.7 | | noche
2:6 ciudad | espías@.6,.4, Rahab@2,.7 | trigo*3@-.6,1~lino, techo%70@1.2,-.9 | noche
2:15 ciudad | espías@-1.4,.8, Rahab@1.2,.4^.7 | muro%80@1.4,-1 | noche
2:22 monte | espías@-1,.7 | |
2:23 campamento | espías@1.2,.7, Josué@-1.2,.7 |`);
historia('jordan', 'Israel cruza el Jordán', 'JOS 3:1-4:24', '¿Qué primer paso te pide Dios antes de abrir el camino?', 'Josué=guerrero; sacerdotes=sacerdote*2; pueblo/hijos_de_Israel=siervo*4; oficiales=guerrero*2', `
3:1 campamento | Josué@-1.4,.7, pueblo@1.6,.7, oficiales@-3,.6 |
3:6 rio | Josué@-2,.8, sacerdotes@-.4,.6, pueblo@2.2,.8 | arcaPacto@.7,.6~arca
3:14 rio | sacerdotes@.1,.3, pueblo@-2.8,.8, Josué@-1.4,.9 | arcaPacto@1.1,.3 | luz
> 3:16 agua abre~pararon
> 3:17 pueblo va @2.8,.8~pasó
4:1 rio | Josué@-1.6,.8, pueblo@2.4,.6 | arcaPacto@.4,-.1, altar@.9,.8~piedras
4:15 rio | Josué@-1.8,.8, sacerdotes@.2,.5, pueblo@2.4,.7 | arcaPacto@1,.4
> 4:18 agua cierra~volvieron
4:19 campo | Josué@-1.2,.7, pueblo@2.2,.7 | altar%130@.6,-.1`);
historia('jerico', 'Los muros de Jericó', 'JOS 6:1-27', '¿Qué muro necesita más fe que fuerza?', 'Josué=guerrero; sacerdotes=sacerdote*2; pueblo=guerrero*4; Rahab=mujer; espías/mancebos=joven*2', `
6:1 desierto | Josué@-1.2,.8 | muro%115@1.2,-1.2~Jericó
6:6 desierto | Josué@-2.4,.6, sacerdotes@-.9,.8, pueblo@2,1 | muro%115@1.2,-1.2, arcaPacto@.3,.8~arca
6:15 desierto | pueblo@1.6,.9, Josué@-2.4,.7, sacerdotes@-.8,.8 | muro%115@1.2,-1.2, arcaPacto@.2,1 | tarde
> 6:16 !cuerno~bocinas
> 6:20 pueblo salta .3~grita; !cuerno~bocinas; muro%115 cae~cayó; !derrumbe~cayó; ruinas entra @1.2,-1.1~cayó
6:22 desierto | Josué@-1.6,.7, espías@-.3,.8, Rahab@1.4,.7 | ruinas@1.6,-1.4, fuego@2.8,-1~fuego`);
historia('acan', 'El pecado escondido de Acán', 'JOS 7:1-26', '¿Hay algo escondido que debas confesar?', 'Josué=guerrero; hombres/varones=guerrero*3; Acán/Achán=hombre; Israel=siervo*3', `
7:1 desierto | Acán@-1.2,.7 | cofre@0,1.1
7:2 desierto | Josué@-1.4,.7, hombres@1.2,.7 | muro%70@2.4,-1.8
7:6 campamento | Josué@-1.1,.7, Israel@1.8,.8 | arcaPacto@.3,-.1~arca | tarde
7:16 campamento | Josué@-1.4,.7, Acán@.9,.8, Israel@2.6,.7 | cofre@-.2,1.1~tomé
7:24 desierto | Josué@-1.4,.7, Israel@2.2,.8 | altar%130@.6,-.1~piedras | tarde`);
historia('sol', 'El día en que el sol se detuvo', 'JOS 10:1-15', '¿Te atreves a orar en grande?', 'reyes/rey=rey*3; Josué=guerrero; Israel/gente=guerrero*3; Gabaonitas/Gabaón=hombre*2', `
10:1 palacio | reyes@-1,.7 | trono@2.4,-.4
10:6 campamento | Gabaonitas@1.4,.7, Josué@-1.2,.7, Israel@-3,.6 |
10:9 desierto | Josué@-2,.8, Israel@-.8,.7, reyes@2.2,.7 | | granizo~piedras
> 10:10 reyes va @3.4,.4>~turbó
10:12 monte | Josué@-.9,.8, Israel@1.6,.8 | solP@1.8,-2.4~sol, luna@-2.4,-2.4~luna | luz`);
historia('debora', 'Débora y Barac', 'JDG 4:1-24', '¿A quién podrías animar a cumplir su llamado?', 'Débora/Débbora=mujer; Barac=guerrero; Sísara=soldado; Jael=mujer; ejército/carros=soldado*2; Jabín=rey', `
4:1 campo | Jabín@1.4,.7, Sísara@2.6,.7 | caballo@-2.8,.3~carros
4:4 campo | Débora@-1.2,.7, Barac@1.2,.7 | palmera@-2.4,-.5
4:12 monte | Barac@-1.8,.8, Débora@-3,.6, Sísara@2.6,.8, ejército@1.4,.6 | caballo@3.4,.2~carros | lluvia
> 4:15 ejército sale~huyó
4:17 tienda | Sísara@-1.4,.8, Jael@1.1,.7 | jarras%60@.1,1.1~leche
4:21 tienda | Jael@.8,.7, Barac@-1.4,.7 | | tarde`);
historia('gedeon', 'Gedeón y el vellón', 'JDG 6:11-40', '¿Te sientes el menor? ¿Qué ve Dios en ti?', 'Gedeón=joven; ángel=angel; siervos=siervo*3; Joás=viejo; hombres/vecinos=hombre*3', `
6:11 trigal | Gedeón@-1.2,.8, ángel@1.3,.6 | arbol@2.6,-.4 | luz
6:19 campo | Gedeón@-1.4,.8, ángel@1.8,.6 | altar@.4,-.1~peña, fuego%70@.4,0^.6~fuego | luz
> 6:21 ángel sale~desapareció
6:25 campo | Gedeón@-1.2,.7, siervos@1.4,.7 | altar@.3,-.3~altar, vaca@-3,.3~toro | noche
6:28 pueblo | hombres@1.6,.7, Joás@-.9,.7 | ruinas%60@0,-.7
6:33 campamento | Gedeón@-1.2,.7 | oveja%70@.6,1~vellón | noche
> 6:38 jarras entra @1.6,1.1~vaso`);
historia('trescientos', 'Los 300 de Gedeón', 'JDG 7:1-25', '¿Confías cuando te quedas con menos?', 'Gedeón=guerrero; pueblo/ellos=guerrero*4; Madianitas/Madián=soldado*3; Fara/Phara=joven; compañero/uno=soldado', `
7:1 campamento | Gedeón@-1.4,.7, pueblo@1.4,.7 |
7:4 rio | Gedeón@-1.8,.7, pueblo@1.2,.8 |
> 7:5 pueblo arrodilla 3~aguas
7:9 campamento | Gedeón@-1.6,.8, Fara@-2.8,.6, compañero@1.4,.6 | tienda@2.6,-.6, panes@.6,.9~pan | noche
7:15 campamento | Gedeón@-1.4,.7, pueblo@1.4,.7 | jarras@0,1.1~cántaros, fuego%40@-.4,1~teas | noche
7:19 monte | Gedeón@-2.4,.7, pueblo@-1,.7, Madianitas@2.2,.8 | jarras@0,1.1~cántaros, fuego%50@-.6,1.1~teas, tienda@3.2,-.8 | noche
> 7:20 !cuerno~bocinas; !piedra~quebrando
> 7:21 Madianitas sale~huyeron`);
historia('jefte', 'El voto de Jefté', 'JDG 11:29-40', '¿Piensas antes de prometer?', 'Jefté=guerrero; hija=mujer; compañeras=mujer*2', `
11:29 desierto | Jefté@-1.1,.7 |
11:34 pueblo | Jefté@-1.6,.7, hija@1,.7 | arpa@1.8,1~adufes
> 11:35 Jefté arrodilla~rompió
11:37 monte | hija@-.8,.7, compañeras@1.1,.7 | | tarde`);
historia('sansonnace', 'El anuncio de Sansón', 'JDG 13:1-25', '¿Para qué crees que naciste?', 'mujer=mujer; Manoa/marido=hombre; ángel=angel; Sansón/niño=nino', `
13:1 campo | mujer@-1.1,.7, ángel@1.3,.6 | | luz~ángel
13:6 pueblo | mujer@1,.7, Manoa@-1.1,.7 |
13:9 campo | mujer@-2.4,.6, ángel@1.4,.6, Manoa@-1,.8 | altar@.4,-.2~altar, fuego%80@.4,-.1^.6~llama | luz
> 13:20 ángel sube 2.4~subió
13:21 campo | Manoa@-1.2,.7, mujer@.2,.8 | altar@1.8,-.2
13:24 pueblo | mujer@-1.4,.6, Sansón@.6,.9 | | luz`);
historia('sansonleon', 'Sansón, el león y el acertijo', 'JDG 14:1-20', '¿Usas tu fuerza para servir o para presumir?', 'Sansón=joven+melena+barba; padre/madre=viejo; mujer=mujer; compañeros/ellos/hombres=hombre*3', `
14:1 pueblo | Sansón@.8,.7, padre@-1.2,.6 |
14:5 huerto | Sansón@-1.1,.7, padre@-3,.4 | leon@1.6,.5~león
> 14:6 leon cae~despedazó
14:8 huerto | Sansón@-1.1,.7 | leon@1.4,.5, paloma%40*3@1.4,-.4~abejas
14:10 casa | Sansón@-1.6,.7, compañeros@1.6,.6, mujer@.2,.8 | mesa@.2,1.2`);
historia('quijada', 'Sansón y la quijada', 'JDG 15:1-20', '¿Buscas a Dios cuando te quedas sin fuerzas?', 'Sansón=joven+melena+barba; Filisteos=soldado*3; suegro/padre=viejo; Judá/hombres=guerrero*2', `
15:1 trigal | Sansón@-1.2,.7, suegro@1.2,.7 | fuego*2@1.8,-.6~fuego
15:9 monte | Judá@1,.7, Sansón@-1.2,.6, Filisteos@3,.8 |
15:14 desierto | Sansón@-1.1,.7, Filisteos@1.6,.7 | huesos%40@-.4,1.1~quijada
> 15:15 Filisteos cae~hirió
15:18 desierto | Sansón@-1,.7 | jarras@.9,.9~aguas`);
historia('dalila', 'Sansón y Dalila', 'JDG 16:4-31', '¿Qué estás dejando que te robe la fuerza?', 'Sansón=joven+melena+barba; Dalila=mujer; príncipes/Filisteos=soldado*3; mozo=nino', `
16:4 casa | Dalila@.9,.7, príncipes@2.6,.6, Sansón@-1.2,.7 | cofre@1.8,1.1~plata
16:13 casa | Dalila@.6,.7, Sansón@-1,.8, príncipes@2.8,.5 | cama@-1.4,1 | noche
> 16:19 Sansón arrodilla~durmiese
> 16:21 Sansón va @2.2,.8~echaron
16:23 templo | príncipes@2.4,.6, mozo@-.8,.9, Sansón@.1,.6 | estatua%60@-2.6,-.9~Dagón
> 16:30 !derrumbe~cayó; estatua%60 cae~cayó; príncipes cae~cayó; Sansón cae~cayó
16:31 campo | mozo@-1,.8 | altar@.9,-.2~sepultaron | tarde`);
historia('rut', 'Rut y Noemí', 'RUT 1:1-22', '¿A quién le dirías "a donde tú vayas, iré yo"?', 'Elimelech/Elimelec/varón/hijos=hombre*3; Noemí/Nohemí=anciana; Rut/Ruth=mujer; Orfa/Orpha/nueras=mujer', `
1:1 desierto | Elimelech@-1.6,.6, Noemí@.2,.8 | burro@2.4,.3
> 1:3 Elimelech sale~murió
1:4 campo | Noemí@-1.4,.7, Orfa@.7,.7, Rut@1.9,.8 |
1:6 desierto | Noemí@-1.2,.7, Rut@.3,.8, Orfa@1.6,.6 |
> 1:14 Orfa va @3.7,.5>~besó; Rut va @-.4,.8<~Rut
1:19 pueblo | Noemí@-1.4,.7, Rut@-.2,.8 | trigo@1.6,.8~cebadas`);
historia('booz', 'Rut y Booz', 'RUT 2:1-4:22', '¿Ves a Dios en los detalles de tu día?', 'Rut/Ruth/moza=mujer+cesta; Noemí=anciana; Booz=hombre; segadores/criado/mozos=siervo*2; ancianos/pueblo/testigos=viejo*3; pariente=hombre; Obed/hijo=nino', `
2:1 pueblo | Rut@.8,.7, Noemí@-1,.7 |
2:3 trigal | Rut@1.4,.8, segadores@2.8,.4, Booz@-1.3,.7 | cesta@.2,1.2~espigas
2:18 pueblo | Rut@.9,.8, Noemí@-1,.7 | trigo%70@0,1.1~cebada
3:1 pueblo | Noemí@-1.1,.7, Rut@.8,.8 |
3:6 trigal | Booz@-1.3,.7, Rut@1.1,.9 | trigo*2@2.4,.6 | noche
3:16 pueblo | Rut@.9,.8, Noemí@-1,.7 | trigo%70@0,1.1~cebada
4:1 ciudad | Booz@-1.4,.7, pariente@.6,.7, ancianos@2.2,.5 | puerta@-3,-.8
4:13 pueblo | Rut@-.3,.7, Booz@-1.6,.6, Noemí@1.2,.7, Obed@.5,1.1~Obed`);
grupo('Samuel, Saúl y David');
historia('ana', 'La oración de Ana', '1SA 1:1-28', '¿Qué le pides a Dios con lágrimas?', 'Ana/Anna=mujer; Elcana=hombre; Peninna/Penina=mujer; Elí/Eli=sacerdote; Samuel/niño=nino', `
1:1 pueblo | Elcana@-1.2,.6, Ana@.6,.8, Peninna@2,.6 |
1:9 templo | Ana@-.8,.8, Elí@2,.6 | trono%60@2.8,.2
> 1:10 Ana arrodilla~oró
1:17 templo | Elí@1.6,.6, Ana@-.8,.8 | | luz
1:19 pueblo | Elcana@-1.2,.6, Ana@.4,.7, Samuel@1.3,1~Samuel |
1:24 templo | Ana@-1.4,.7, Samuel@-.3,1, Elí@1.6,.6 | vaca@-3,.2~becerros`);
historia('samuel', 'Habla, que tu siervo oye', '1SA 3:1-21', '¿Cuándo fue la última vez que guardaste silencio para oír a Dios?', 'Samuel=nino; Elí/Eli=sacerdote', `
3:1 templo | Samuel@1.2,.8, Elí@-1.8,.6 | arcaPacto@2.6,-.1, lamparas%40@.2,1.1~lámpara | noche
> 3:5 Samuel va @-.7,.8<~corriendo
> 3:6 Samuel va @-.7,.8<~vino
> 3:9 Samuel va @1.2,.8~fue
3:10 templo | Samuel@.4,.8 | arcaPacto@2.4,-.1 | noche, luz
3:15 templo | Samuel@.8,.8, Elí@-1.2,.6 | puerta%80@2.8,-.8~puertas`);
historia('arcaperdida', 'El arca capturada', '1SA 4:1-22', '¿Usas a Dios como amuleto o lo sigues de verdad?', 'Israel/pueblo=guerrero*3; Filisteos=soldado*3; Ophni/Ofni/Phinees/Finees=sacerdote*2; Elí/Eli=sacerdote; hombre/mensajero/Benjamín=siervo; nuera=mujer', `
4:1 desierto | Israel@-1.4,.7, Filisteos@1.6,.7 |
4:4 campamento | Israel@-1.4,.7, Ophni@1.1,.6, Filisteos@3,.5 | arcaPacto@0,.9~arca
4:10 desierto | Filisteos@1.4,.7, Israel@-1.6,.7 | arcaPacto@.1,1
> 4:10 Israel cae~cayeron
> 4:11 arcaPacto va @2.8,.9~arca
4:12 ciudad | hombre@1.2,.8, Elí@-1.2,.6 | trono%60@-1.9,.3~silla | tarde
> 4:18 Elí cae~cayó
4:19 pueblo | nuera@-.9,.7 | | tarde`);
historia('dagon', 'El arca entre los filisteos', '1SA 5:1-6:21', '¿Qué ídolo se cae cuando Dios entra?', 'Filisteos/ellos=soldado*3; sacerdotes/adivinos=viejo*2; príncipes=soldado*2; Bethsemitas/Bethsemes/Bet-semes=siervo*2', `
5:1 templo | Filisteos@-1.8,.7 | arcaPacto@.4,.4~arca, estatua%65@2.2,-.7~Dagón
> 5:3 estatua%65 cae~postrado
> 5:4 !piedra~cortadas
5:6 ciudad | Filisteos@-1.2,.7, príncipes@1.8,.6 | arcaPacto@.3,.8
6:1 campo | Filisteos@-1.4,.7, sacerdotes@1,.7 | arcaPacto@2.6,.2, monedas@0,1.1~oro
6:10 campo | Filisteos@-2.6,.6 | vaca*2@1.6,.5~vacas, arcaPacto@0,.4~arca
6:13 trigal | Bethsemitas@1.6,.7 | arcaPacto@-.4,.7~arca, altar@.4,-.3~piedra`);
historia('saul', 'Saúl, el primer rey', '1SA 9:1-10:27', '¿Te escondes cuando Dios te llama?', 'Saúl=joven; criado=siervo; Cis=viejo; Samuel=profeta; mozas=mujer+cantaro*2; pueblo=siervo*4; profetas=profeta*2; tío=hombre', `
9:1 campo | Cis@-1.4,.6, Saúl@.8,.7, criado@2,.6 | burro*2@-3.1,.4~asnas
9:5 desierto | Saúl@-1.2,.7, criado@.7,.8 |
9:11 ciudad | Saúl@-1.4,.7, criado@-2.6,.5, mozas@.9,.7, Samuel@2.4,.6 | pozo@.1,-.4
9:22 casa | Samuel@-1.2,.6, Saúl@.8,.7, criado@2.1,.6 | mesa@-.1,1.2
10:1 campo | Samuel@.9,.7, Saúl@-.9,.7 | copa@0,1.1~ampolla | luz
10:9 campo | Saúl@-1.2,.7, profetas@1.4,.7 | arpa@.2,1.1 | luz
10:14 casa | tío@-1.1,.7, Saúl@1,.7 |
10:17 campamento | Samuel@-1.4,.7, pueblo@1.7,.7, Saúl@.1,.9 | cofre*2@3.4,1~bagaje, corona@.1,1.4~rey`);
historia('desobedece', 'Obedecer es mejor que sacrificar', '1SA 15:1-35', '¿Obedeces a medias?', 'Samuel=profeta; Saúl=rey; Agag=rey; pueblo=guerrero*3', `
15:1 campamento | Samuel@-1.1,.7, Saúl@1.1,.7 |
15:4 desierto | Saúl@-1.6,.7, pueblo@.4,.7, Agag@2.6,.7 | oveja*3@3.2,1.1~ovejas, vaca@-3.2,.3~ganado
15:10 campo | Samuel@-1,.7 | | noche
15:13 campo | Saúl@1.1,.7, Samuel@-1.1,.7, pueblo@2.9,.6 | oveja*3@3,1.2, altar@.1,-.4
15:32 campo | Samuel@-1.1,.7, Agag@1.1,.7, Saúl@2.8,.5 | | tarde`);
historia('ungido', 'David es ungido', '1SA 16:1-13', '¿Qué ve Dios en tu corazón que otros no ven?', 'Samuel=profeta; Isaí=viejo; hijos/Eliab/Abinadab/Samma=guerrero*3; David/menor=joven; ancianos=viejo*2', `
16:1 campo | Samuel@-1.1,.7 | copa@0,1.1~cuerno
16:4 pueblo | Samuel@-1.2,.7, ancianos@1.2,.7, Isaí@2.9,.6 | vaca@-3,.3
16:6 pueblo | Samuel@-1.6,.7, hijos@1.4,.6, Isaí@-.2,.5 |
16:11 pueblo | Samuel@-1.1,.7, Isaí@-2.4,.5, David@.8,.8, hijos@2.6,.5 | oveja*2@3.4,1.2~ovejas, copa@-.2,1.1~cuerno | luz~ungiólo`);
historia('arpa', 'David toca el arpa para Saúl', '1SA 16:14-23', '¿Cómo podría tu talento darle paz a alguien?', 'Saúl=rey; criados=siervo*2; David=joven+arpa; Isaí=viejo', `
16:14 palacio | Saúl@-1.4,.6, criados@1.2,.7 | trono@-2.6,-.4 | tinieblas
16:19 campo | Isaí@-1.2,.6, David@.6,.8 | oveja*3@2.4,1, burro@-3,.3~asno
16:21 palacio | David@1,.8, Saúl@-1.4,.6 | trono@-2.6,-.4 | luz~arpa`);
{ const i = HISTORIAS.findIndex(h => h.id === 'david'); if (i >= 0) HISTORIAS.push(...HISTORIAS.splice(i, 1)); } // David y Goliat tiene su propia escena, en david/
historia('jonatan', 'David y Jonatán', '1SA 20:1-42', '¿Qué clase de amigo eres?', 'David=joven; Jonatán=guerrero; Saúl=rey; muchacho=nino; Abner=soldado', `
20:1 campo | David@-1,.7, Jonatán@1,.7 |
20:24 palacio | Saúl@-1.4,.6, Jonatán@1.2,.7, Abner@2.6,.6 | mesa@-.1,1.2, trono@-2.6,-.4
20:35 campo | Jonatán@-1.4,.7, muchacho@.4,.9 | altar%80@2.6,.1
20:41 campo | David@.7,.7, Jonatán@-.7,.7 | altar%80@2.6,.1 | tarde
> 20:41 David arrodilla 2.5~inclinóse`);
historia('cueva', 'David perdona a Saúl', '1SA 24:1-22', '¿Qué harías si pudieras vengarte?', 'Saúl=rey; David=guerrero; hombres/varones=guerrero*3', `
24:1 desierto | Saúl@-1,.7, hombres@1.2,.6 | oveja*2@3,1
24:3 cueva | Saúl@.9,.7, David@-1.4,.5, hombres@-3,.3 | | tinieblas
> 24:5 David va @.1,.8~levantóse
24:9 monte | David@-1.2,.7, Saúl@1.4,.7 |
> 24:9 David arrodilla 2~inclinó`);
historia('abigail', 'Abigail, la que hizo la paz', '1SA 25:2-42', '¿Sabes apagar un pleito en vez de encenderlo?', 'Nabal=hombre; Abigail=mujer; David=guerrero; mancebos/criados/mozos=siervo*2', `
25:2 campo | Nabal@-1.1,.7, Abigail@.6,.7 | oveja*4@2.6,1
25:4 desierto | David@-1.4,.7, mancebos@.6,.7, Nabal@2.4,.6 | oveja*3@3.4,1.1
25:14 pueblo | mancebos@1.1,.7, Abigail@-1,.7 | panes@.1,1.1~panes, burro*2@-3,.3~asnos
25:20 monte | Abigail@1,.7, David@-1.3,.7, mancebos@-3,.5 | burro@2.6,.3, panes@.1,1.2
> 25:23 Abigail arrodilla~postrándose
25:36 casa | Abigail@.9,.7, Nabal@-1.1,.7 | mesa@0,1.2
> 25:37 Nabal cae~corazón
25:39 desierto | David@-1.4,.7, mancebos@.4,.6, Abigail@1.6,.7 |`);
historia('endor', 'Saúl en Endor', '1SA 28:3-25', '¿A quién acudes cuando tienes miedo?', 'Saúl=rey; Filisteos=soldado*3; criados=siervo*2; mujer/pythonisa=anciana; Samuel=viejo', `
28:3 campamento | Saúl@-1.2,.7, criados@1.2,.7, Filisteos@3.1,.6 | | tarde
28:8 cueva | Saúl@-1.2,.7, mujer@1.1,.7, criados@-2.8,.5, Samuel@2.4,.2~anciano | fuego%60@.1,.6 | noche
> 28:14 Saúl arrodilla 3~humillando
28:20 cueva | Saúl@-.8,.7, mujer@1.1,.7, criados@-2.4,.5 | fuego%60@2.4,.4, panes@.2,1.1~pan | noche
> 28:20 Saúl cae~cayó
> 28:23 Saúl levanta~levantóse`);
historia('muertesaul', 'La muerte de Saúl', '1SA 31:1-13', '¿Cómo quieres que termine tu historia?', 'Israel/hijos_de_Israel=guerrero*3; Filisteos=soldado*3; Saúl=rey; escudero=joven; hombres/Jabes=guerrero*2', `
31:1 monte | Filisteos@1.8,.7, Israel@-1.8,.7, Saúl@-.3,.8, escudero@.7,1 | | tarde
> 31:4 Saúl arrodilla~echóse
> 31:6 Saúl cae~murió
31:8 monte | Filisteos@1,.7 | | tarde
31:11 campo | hombres@-1,.7 | arbol@1.2,-.3~árbol | noche`);
historia('danza', 'David danza ante el arca', '2SA 6:1-23', '¿Te da pena adorar con todo?', 'David=rey; Uzza=hombre; Israel/casa_de_Israel/pueblo=siervo*3; Mical=reina; Obed-edom=hombre', `
6:1 camino | David@-1.8,.7, Uzza@1.8,.5, Israel@-3.2,.6 | arcaPacto@.4,.5~arca, vaca@-.7,.5~bueyes
> 6:7 Uzza cae~hirió
6:9 pueblo | David@-1.4,.7, Obed-edom@1.6,.7 | arcaPacto@.3,.8
6:12 ciudad | David@-1.4,.8, Israel@1.8,.6, Mical@3.2,.2^1~Mical | arcaPacto@.3,.5 | luz
> 6:14 David salta .4~saltaba; !cuerno~saltaba
> 6:16 David salta .4~saltaba
6:20 palacio | Mical@1.1,.7, David@-1.1,.7 |`);
historia('promesa', 'La promesa a David', '2SA 7:1-29', '¿Qué te ha prometido Dios que dure para siempre?', 'David/rey=rey; Nathán/Natán=profeta', `
7:1 palacio | David@-1.2,.6, Nathán@1.1,.7 | trono@-2.6,-.4
7:4 casa | Nathán@-1,.7 | | noche, luz
7:17 palacio | Nathán@1.1,.7, David@-1.2,.6 | trono@-2.6,-.4
7:18 templo | David@-.8,.7 | arcaPacto@1.2,.2 | luz
> 7:18 David arrodilla~delante`);
historia('mefiboset', 'Un lugar en la mesa del rey', '2SA 9:1-13', '¿A quién podrías invitar a tu mesa?', 'David/rey=rey; Siba/Siva/siervo=siervo; Mefiboset/Mephiboseth=pobre', `
9:1 palacio | David@-1.4,.6, Siba@1,.7 | trono@-2.6,-.4
9:6 palacio | Mefiboset@.9,.8, David@-1.4,.6, Siba@2.6,.6 | trono@-2.6,-.4
> 9:6 Mefiboset arrodilla 2.5~postróse
9:11 palacio | Siba@2.8,.5, David@-1.4,.5, Mefiboset@.9,.6 | mesa@-.2,1.1~mesa`);
historia('natan', 'Natán confronta a David', '2SA 11:1-12:25', '¿Quién tiene permiso de decirte la verdad?', 'David/rey=rey; mujer/Bathsheba/Betsabé=mujer; Urías/Uría/Uria=soldado; Joab=soldado; mensajero/mensajeros=siervo; Nathán/Natán=profeta; Salomón/niño=nino', `
11:1 palacio | David@-1.1,.7 | luna@2.4,-2.2 | noche
11:6 palacio | David@-1.4,.6, Urías@1.1,.7 | mesa@0,1.2~convidó | tarde
11:14 desierto | Joab@-1.4,.7, Urías@1,.7 | muro%80@2.2,-1.8
> 11:17 Urías cae~murió
11:18 palacio | mensajero@1,.7, David@-1.2,.6 | trono@-2.6,-.4
12:1 palacio | Nathán@1.1,.7, David@-1.2,.6 | trono@-2.6,-.4, cordero@.1,1.1~cordera
> 12:13 David arrodilla 3~Pequé
12:15 palacio | David@-1,.8, mensajero@1.6,.7~siervos | cama%80@2.6,.2 | tarde
> 12:16 David arrodilla~rogó
> 12:20 David levanta~levantó
12:24 palacio | David@-1.4,.6, mujer@.5,.7, Salomón@1.3,1~Salomón | | luz`);
historia('absalon', 'Absalón, hijo mío', '2SA 18:1-33', '¿Cómo te ama tu Padre aunque te alejes?', 'David/rey=rey; pueblo=guerrero*3; Joab=soldado; Absalón=joven; Ahimaas=joven; Cusi=etiope; atalaya=soldado', `
18:1 ciudad | David@-1.4,.6, pueblo@1.6,.7, Joab@.2,.8 | puerta@-3,-.8
18:6 huerto | pueblo@-2.2,.6, Absalón@.7,.5~Absalón, Joab@-.8,.8~Joab | arbol%150@1.2,-.5~alcornoque, burro@.7,.3~mulo
> 18:9 Absalón sube .6~asiósele; burro sale~delante
> 18:14 Absalón sale .9
18:19 campo | Ahimaas@.6,.7, Joab@-1,.6, Cusi@2,.8 | altar@3,-.2
18:24 ciudad | David@-1.4,.6, atalaya@-2.9,.3^.9, Ahimaas@1,.8, Cusi@2.4,.7 | puerta@-2.6,-.8
> 18:33 David arrodilla~turbó`);
grupo('Los reyes y los profetas');
historia('salomon', 'La sabiduría de Salomón', '1KI 3:1-28', 'Si Dios te dijera "pide lo que quieras", ¿qué pedirías?', 'Salomón/rey=rey; mujeres/rameras/mujer=mujer*2; guarda=soldado', `
3:1 templo | Salomón@-1,.7 | altar@1.2,-.1~altar
3:5 palacio | Salomón@-1.1,.8 | cama@-1.4,.9 | noche, luz
3:16 palacio | mujeres@1.2,.7, Salomón@-1.4,.6 | trono@-2.6,-.4, cesta@.2,1.1~hijo
3:24 palacio | Salomón@-1.4,.6, guarda@-.2,.5~cuchillo, mujeres@1.7,.7 | trono@-2.6,-.4, cesta@.5,1.1`);
historia('templosalomon', 'Salomón construye el templo', '1KI 5:1-6:14', '¿Qué estás construyendo para Dios?', 'Hiram=rey; Salomón/rey=rey; obreros/hombres=siervo*3', `
5:1 palacio | Hiram@1.1,.7, Salomón@-1.2,.6 | trono@-2.6,-.4
5:7 mar | Hiram@-1.4,.8 | barca%80@1.4,.2~balsas, arbol*2@-3.2,-.2~cedro
5:13 campo | Salomón@-1.6,.7, obreros@.9,.7 | altar*2@2.8,.3~piedras
6:1 campo | Salomón@-2.4,.8, obreros@2.4,.8 | templo%110@.1,-1.2~edificar
6:11 campo | Salomón@-1.4,.8 | templo%110@.8,-1.3 | luz`);
historia('dedicacion', 'La gloria llena el templo', '1KI 8:1-30', '¿Cómo cambiaría tu día si recordaras que Dios está contigo?', 'Salomón/rey=rey; ancianos=viejo*2; sacerdotes=sacerdote*2; Israel/congregación=siervo*3', `
8:1 ciudad | Salomón@-1.6,.7, ancianos@.4,.6, sacerdotes@2.2,.7 | arcaPacto@1.2,1~arca, oveja*2@-3.2,1~ovejas
8:6 templo | sacerdotes@.9,.7, Salomón@-1.8,.7 | arcaPacto@-.1,.1~arca, nube%130@0,-1.6~nube | luz~nube
8:12 templo | Salomón@-1.2,.7, Israel@1.6,.8 | altar@.1,-.2~altar | luz
> 8:22 Salomón arrodilla 2~extendiendo`);
historia('saba', 'La reina de Saba', '1KI 10:1-13', '¿Se nota en ti algo que venga de Dios?', 'reina=reina; Salomón/rey=rey; siervos=siervo*2', `
10:1 ciudad | reina@1.2,.7, Salomón@-1.2,.7 | camello*2@2.8,.2~camellos, cofre@.2,1.1~oro
10:4 palacio | reina@1.1,.7, Salomón@-1.3,.6, siervos@-3.4,.7 | trono@-2.5,-.4, mesa@0,1.2~mesa
10:10 palacio | reina@1.1,.7, Salomón@-1.3,.6 | trono@-2.5,-.4, cofre*2@.2,1.1~oro
10:13 ciudad | Salomón@-1.4,.7, reina@.9,.7 | camello*2@2.8,.2`);
historia('division', 'El reino se divide', '1KI 12:1-24', '¿De quién escuchas los consejos?', 'Roboam/Rehoboam/rey=rey; Jeroboam=hombre; pueblo/Israel=siervo*3; ancianos=viejo*2; mancebos=joven*2; Semeías/Semaías=profeta', `
12:1 ciudad | Roboam@-1.4,.6, Jeroboam@.6,.7, pueblo@2,.7 |
12:6 palacio | Roboam@-1.2,.6, ancianos@1,.6, mancebos@2.6,.7 | trono@-2.6,-.4
12:12 ciudad | Roboam@-1.4,.6, Jeroboam@.6,.8, pueblo@2.1,.7 |
> 12:16 pueblo va @3.4,.5>~fue
12:18 ciudad | Roboam@-1.6,.7, Jeroboam@2.2,.7 | caballo@-2.8,.3~carro, corona@2.2,1.3~rey
12:22 ciudad | Semeías@.9,.7, Roboam@-1.2,.7 | | luz`);
historia('viuda', 'Elías, los cuervos y la viuda', '1KI 17:1-24', '¿Compartirías lo último que tienes?', 'Elías=profeta; Achab/Acab=rey; mujer/viuda/madre=mujer; hijo/niño=nino', `
17:1 palacio | Elías@.9,.7, Achab@-1.4,.6 | trono@-2.6,-.4
17:2 rio | Elías@-1.1,.8 | cuervo*2@.8,.2~cuervos, panes@.2,1.1~pan
17:8 ciudad | Elías@-1.2,.7, mujer@1.1,.7 | puerta@-2.8,-.8~puerta, jarras%80@2.2,.9~vaso, panes%70@.1,1.1~torta
17:17 casa | mujer@1,.7, Elías@-1.2,.7, hijo@.2,.9 | cama@.2,.8
> 17:17 hijo cae~enfermó
> 17:21 Elías arrodilla 2.5~clamó
> 17:22 hijo levanta~revivió; +luz~revivió`);
historia('carmelo', 'Fuego en el monte Carmelo', '1KI 18:1-46', '¿Hasta cuándo dudarás entre dos caminos?', 'Elías=profeta; Achab/Acab=rey; Abdías=hombre; profetas=sacerdote*3; pueblo=siervo*3; criado=joven', `
18:1 desierto | Elías@-1.6,.7, Abdías@.9,.7, Achab@2.4,.6 |
18:17 desierto | Achab@1.1,.7, Elías@-1.1,.7 |
18:20 monte | Elías@-1.6,.7, Achab@-3,.5, pueblo@3,.7, profetas@1.6,.8 | altar@.4,-.3~buey
> 18:26 profetas salta .3~saltando
18:30 monte | Elías@-1.2,.7, pueblo@2,.8 | altar@.4,-.3, jarras@1.2,1.1~cántaros | tarde
> 18:38 fuego entra @.4,-.2^.5~fuego; !rayo~fuego; +luz~fuego
> 18:39 pueblo arrodilla 4~cayeron
18:41 monte | Elías@-1,.7, Achab@1.4,.6, criado@-2.4,.8 | nubeOscura@2.2,-2~nube | lluvia~lluvia, tinieblas~oscurecieron`);
historia('silbo', 'El silbo apacible', '1KI 19:1-21', '¿Qué te dice Dios cuando bajas el ruido?', 'Achab/Acab=rey; Jezabel=reina; Elías=profeta; ángel=angel; Eliseo=joven', `
19:1 palacio | Achab@-1.3,.6, Jezabel@.9,.7 | trono@-2.6,-.4
19:3 desierto | Elías@-1,.8, ángel@1.3,.6 | arbol%80@-1.9,-.1~enebro, panes%80@.2,1.1~torta | tarde
> 19:5 Elías cae~dormido
> 19:6 Elías levanta~miró
19:8 cueva | Elías@-1,.8 | fuego@1.8,.1~fuego | noche
> 19:11 !derrumbe~quebraba; !derrumbe~terremoto
> 19:12 fuego sale .55; +luz~silbo
> 19:13 Elías arrodilla 2~cubrió
19:19 trigal | Elías@-1.3,.7, Eliseo@1,.7 | vaca*2@2.6,.5~bueyes`);
historia('nabot', 'La viña de Nabot', '1KI 21:1-29', '¿Qué haces cuando no te dan lo que quieres?', 'Naboth/Nabot=hombre; Achab/Acab=rey; Jezabel=reina; ancianos/hombres=viejo*2; Elías=profeta', `
21:1 huerto | Naboth@1.1,.7, Achab@-1.2,.6 | arbolFruto%70@2.4,-.2~viña
21:4 palacio | Achab@-1.3,.7, Jezabel@1,.7 | cama@-1.8,1~cama, corona@.1,1.2~rey
21:8 ciudad | Jezabel@-1.6,.6, ancianos@.6,.6, Naboth@2.1,.8 | rollo@-.5,1.1~cartas | tarde
> 21:13 Naboth sale .9
21:15 huerto | Jezabel@-2.6,.6, Achab@-1.2,.6, Elías@1.2,.7 | arbolFruto%70@2.6,-.2 | tarde
> 21:27 Achab arrodilla 3~rasgó`);
historia('carrofuego', 'Elías sube en un carro de fuego', '2KI 2:1-18', '¿Qué quisieras heredar de alguien que ama a Dios?', 'Elías=profeta; Eliseo=joven; hijos_de_los_profetas/profetas=profeta*2', `
2:1 camino | Elías@-.9,.7, Eliseo@.8,.8, hijos_de_los_profetas@2.8,.5 |
2:7 rio | Elías@-.8,.8, Eliseo@.6,.9, hijos_de_los_profetas@-3.2,.5 |
> 2:8 agua abre~apartaron
2:9 desierto | Elías@.3,.6, Eliseo@-1.4,.8 | carro@2.2,.1~carro | luz~fuego
> 2:11 carro va @1.4,-.3~apartó; Elías va @1.0,-.3~subió; carro sube 2.4~cielo; Elías sube 2.8~cielo
2:13 rio | Eliseo@-1,.8, hijos_de_los_profetas@2.2,.7 |
> 2:14 agua abre~apartaron`);
historia('aceite', 'El aceite de la viuda', '2KI 4:1-7', '¿Qué poco tienes que Dios pueda multiplicar?', 'mujer/sierva=mujer; Eliseo=profeta; hijos/hijo=nino*2', `
4:1 pueblo | mujer@.9,.7, Eliseo@-1.1,.7 |
4:5 casa | mujer@-1,.7, hijos@.7,.9 | jarras@1.8,.9~vasos, jarras#2@-2.6,1~vaso | luz
4:7 pueblo | mujer@.9,.7, Eliseo@-1.1,.7 | monedas@.1,1.1~paga`);
historia('sunamita', 'El hijo de la sunamita', '2KI 4:8-37', '¿A dónde corres cuando todo se derrumba?', 'Eliseo=profeta; mujer/Sunamita=mujer; Giezi/criado=siervo; marido/padre=viejo; niño=nino', `
4:8 pueblo | Eliseo@-1.4,.7, mujer@.9,.7, Giezi@-2.6,.5, marido@2.2,.6 | mesa%70@.1,1.2~comiese
4:18 trigal | niño@.4,.9, marido@-1,.6 |
4:22 desierto | mujer@-1.4,.8, Giezi@.6,.7, Eliseo@2,.6 | burro@-2.8,.4
> 4:27 mujer va @1.2,.9~asió; mujer arrodilla~asió
4:32 casa | Eliseo@-1.2,.7, mujer@2.4,.7, niño@.3,.9 | cama@.3,.8
> 4:32 niño cae .02
> 4:35 niño levanta~abrió; +luz~abrió`);
historia('naaman', 'Naamán se lava siete veces', '2KI 5:1-27', '¿Te cuesta obedecer algo sencillo?', 'Naamán=soldado; muchacha=mujer; mujer/señora=reina; rey=rey; Eliseo=profeta; criados=siervo*2; Giezi=siervo', `
5:1 pueblo | Naamán@-1.2,.7, muchacha@1.9,.8, mujer@.7,.6 |
5:5 palacio | rey@-1.4,.6, Naamán@1,.7 | trono@-2.6,-.4, rollo@-.1,1.1~carta
5:8 pueblo | Naamán@-1.2,.7, Eliseo@2.4,.4, criados@-2.8,.6 | caballo@-3.4,.2~caballos
5:14 rio | Naamán@.1,.6, criados@-2.2,.7 | | luz~limpio
> 5:14 Naamán arrodilla 2.2~zambullóse
5:15 pueblo | Naamán@-1,.7, Eliseo@1,.7, criados@-2.8,.5 | cofre@.1,1.1~presente
5:20 camino | Giezi@-1,.8, Naamán@1.1,.7 | monedas@.2,1.1~plata
5:25 casa | Giezi@.9,.7, Eliseo@-1.1,.7 | | tarde`);
historia('hacha', 'El hacha que flotó', '2KI 6:1-7', '¿Le cuentas a Dios también tus problemas pequeños?', 'hijos_de_los_profetas/uno/ellos=profeta*2; Eliseo=profeta', `
6:1 campo | hijos_de_los_profetas@1.1,.7, Eliseo@-1.1,.7 |
6:4 rio | hijos_de_los_profetas@1.4,.7, Eliseo@-1.2,.7 | arbol@2.9,-.2~madera, peces%60@.1,1~hacha`);
historia('invisible', 'El ejército invisible', '2KI 6:8-23', '¿Qué temor se iría si vieras quién está contigo?', 'rey=rey; Eliseo/varón_de_Dios=profeta; siervos=soldado*2; mozo/criado=joven; Siros/ejército=soldado*3', `
6:8 campamento | rey@-1.2,.7, siervos@1.2,.7 |
6:14 ciudad | mozo@-.2,.8, Eliseo@-1.4,.7, Siros@2.4,.7 | caballo@3.6,.2~carros | noche
6:17 ciudad | Eliseo@-1.2,.7, mozo@.1,.8, Siros@2.8,.8 | carro@1.2,-.9^.9~fuego, carro#2@-2.6,-1^1.1~carros | luz~abrió
6:18 ciudad | Eliseo@-1.2,.7, Siros@1.4,.7 | | tinieblas~ceguedad
6:21 ciudad | rey@-1.6,.6, Eliseo@-.4,.7, Siros@1.7,.7 | mesa@.5,1.2~comida`);
historia('leprosos4', 'Los cuatro leprosos', '2KI 7:1-20', '¿Guardas para ti una buena noticia?', 'Eliseo=profeta; príncipe=soldado; leprosos/ellos=pobre*3; rey=rey; pueblo=siervo*3', `
7:1 ciudad | Eliseo@-1.1,.7, príncipe@1.1,.7 |
7:3 desierto | leprosos@-1.2,.7 | puerta@-2.9,-.8, tienda@1.6,-.6~campo, tienda#2@3,-.9~tienda, mesa%70@.6,1.1~comieron | tarde
7:9 ciudad | leprosos@1.2,.7, rey@-1.4,.6 | puerta@2.6,-.8 | noche
7:14 desierto | príncipe@-1,.7 | caballo@1,.3~caballos
7:16 ciudad | pueblo@.6,.7, príncipe@-1.4,.7, rey@-2.8,.5 | puerta@-1.2,-.9, trigo*3@2.6,.6~harina`);
historia('joas', 'El niño rey', '2KI 11:1-21', '¿Crees que eres muy joven para lo que Dios quiere?', 'Athalía/Atalía=reina; Josaba=mujer; Joas/Joás/rey=nino; Joiada=sacerdote; capitanes/centuriones/guardia=soldado*3; pueblo=siervo*3', `
11:1 palacio | Athalía@1.4,.7, Josaba@-1.2,.7, Joas@-.3,1 | | tarde
> 11:2 Josaba va @-3.2,.4<~ocultólo; Joas va @-2.6,.6<~ocultólo
11:4 templo | Joiada@-1.4,.6, capitanes@1.6,.7, Joas@-.2,.9 | corona@-.2,1.5~corona, rollo%60@.6,1.2~testimonio
> 11:12 Joas salta~corona; !cuerno~viva
11:13 templo | Joas@-1.2,.7, Joiada@-2.4,.6, Athalía@1,.7, capitanes@2.6,.6 |
> 11:16 Athalía sale~camino
11:17 templo | Joiada@-1.6,.6, Joas@-.4,.8, pueblo@1.6,.7 | trono@.6,-.5~trono`);
historia('senaquerib', 'Ezequías y el ejército asirio', '2KI 18:13-19:37', '¿Pones tus problemas delante de Dios?', 'Senaquerib/Sennaquerib=rey; Ezechías/Ezequías=rey; Rabsaces=soldado; Eliacim/Sebna/Joah=siervo*2; Isaías=profeta; ángel=angel+espada', `
18:13 ciudad | Senaquerib@1.4,.7, Ezechías@-1.4,.6 | cofre@0,1.1~plata
18:17 ciudad | Rabsaces@1.4,.8, Eliacim@-1.2,.5 | muro%90@-1.6,-1~muro, caballo@3,.3~caballos
19:1 templo | Ezechías@-1,.7, Eliacim@1,.7 | | tarde
19:5 pueblo | Isaías@-1,.7, Eliacim@1.1,.7 |
19:8 desierto | Rabsaces@.9,.7, Senaquerib@-1.1,.7 | rollo@0,1.1~embajadores
19:14 templo | Ezechías@-.8,.7 | rollo@.4,1~letras | luz
> 19:15 Ezechías arrodilla~oró
19:20 ciudad | Isaías@-1.1,.7, Ezechías@1.1,.7 | | luz
19:35 campamento | ángel@0,-.4^1.2, Senaquerib@2.6,.7 | | noche, luz~ángel`);
historia('reloj', 'La sombra que retrocedió', '2KI 20:1-11', '¿Qué harías con quince años más?', 'Ezechías/Ezequías=rey; Isaías=profeta', `
20:1 palacio | Ezechías@-1,.7, Isaías@1.3,.7 | cama@-1.2,.9 | tarde
> 20:2 Ezechías arrodilla~oró
20:4 palacio | Isaías@1,.7, Ezechías@-1.1,.7 | cama@-1.4,1, solP@2.6,-1.8~sombra | luz`);
historia('josias', 'Josías encuentra el libro', '2KI 22:1-23:3', '¿Qué pasaría si leyeras la Biblia como nueva?', 'Josías/rey=rey; Saphán/Safán=hombre; Hilcías=sacerdote+rollo; Hulda/Huldah=mujer; pueblo/ancianos=siervo*3', `
22:1 palacio | Josías@-1.2,.6, Saphán@1.1,.7 | trono@-2.6,-.4
22:8 templo | Hilcías@-1.1,.7, Saphán@1.1,.7 | rollo@0,1.1~libro | luz~libro
22:10 palacio | Saphán@1.1,.7, Josías@-1.2,.6 | trono@-2.6,-.4, rollo@0,1.1
> 22:11 Josías arrodilla 3~rasgó
22:14 casa | Hulda@-1,.7, Hilcías@1,.7, Saphán@2.3,.6 |
23:1 templo | Josías@-1.4,.6, pueblo@1.5,.7 | rollo@-.2,1.1~libro | luz`);
historia('caidajerusalen', 'La caída de Jerusalén', '2KI 25:1-21', '¿Qué advertencia has dejado pasar?', 'Nabucodonosor=rey; ejército/Caldeos=soldado*3; Sedechías/Sedequías/rey=rey; Nabuzaradán=soldado; pueblo/Judá=siervo*3', `
25:1 ciudad | Nabucodonosor@2.6,.7, ejército@1.2,.7, Sedechías@-1.6,.6 | muro%90@-1.4,-1 | tarde
25:4 desierto | Sedechías@-1.2,.7, ejército@1.6,.7 | muro%60@-2.8,-1.9 | noche
25:8 ciudad | Nabuzaradán@1.4,.8, pueblo@-1.6,.8 | ruinas@.2,-1, fuego@-2.4,-.8~quemó, fuego#2@1.8,-.8~casas | tinieblas
25:13 desierto | ejército@1,.7, pueblo@-1.4,.8 | cofre*2@3,.8~vasos, ruinas@-2.4,-1.6 | tarde`);
historia('josafat', 'Ganar la batalla cantando', '2CH 20:1-30', '¿Puedes alabar antes de ver la victoria?', 'Josafat/Josaphat=rey; Judá/pueblo=siervo*4; Jahaziel=profeta; cantores/algunos/Levitas=sacerdote*2; Moab/Ammón=soldado*3', `
20:1 ciudad | Josafat@-1.2,.7, Judá@1.4,.7 |
20:5 templo | Josafat@-1.1,.7, Judá@1.5,.8, Jahaziel@.1,.9 | | luz~Espíritu
> 20:18 Josafat arrodilla 3~inclinó; Judá arrodilla 3~postraron
20:20 desierto | Josafat@-2.4,.6, cantores@-.8,.8, Judá@-3.6,.4, Moab@2.2,.7 | arpa@0,1.2~cantasen | luz
> 20:22 cantores salta .3~alabanza
> 20:23 Moab cae~matarlos
20:24 desierto | Judá@-1,.7, Josafat@.8,.6 | cofre*2@2.2,.9~despojo, arpa@-.1,1.2~arpas`);
grupo('El regreso y Ester');
historia('regreso', 'El regreso a casa', 'EZR 1:1-11', '¿De qué te ha hecho volver Dios?', 'Ciro/rey=rey; jefes/Judá=hombre*2; sacerdotes=sacerdote*2; Mitrídates/Mitridates/tesorero=siervo', `
1:1 palacio | Ciro@-1.2,.6 | trono@-2.4,-.4, rollo@.2,1.1~escrito
1:5 desierto | jefes@-1,.7, sacerdotes@1.1,.7 | camello@3,.2, cofre@.1,1.2~vasos
1:7 palacio | Ciro@-1.4,.6, Mitrídates@1,.7 | cofre*2@2.2,1~vasos, copa@0,1.1~tazones`);
historia('cimientos', 'Los cimientos del templo nuevo', 'EZR 3:1-13', '¿Celebras los comienzos pequeños?', 'pueblo/hijos_de_Israel=siervo*4; Jesuá/Josué=sacerdote; Zorobabel=hombre; ancianos/viejos=viejo*2; Levitas/sacerdotes=sacerdote*2', `
3:1 ciudad | pueblo@1.7,.7, Jesuá@-1.4,.7, Zorobabel@-2.6,.6 | altar@.1,-.2~altar, fuego@.1,-.1^.5~holocaustos
3:8 campo | Zorobabel@-1.6,.7, Levitas@.2,.7, pueblo@2.2,.8, ancianos@3.6,.5 | altar*3@1.6,-.5~cimientos, arpa@-.6,1.2~trompetas
> 3:11 pueblo salta .25~aclamaba
> 3:12 ancianos arrodilla 3~lloraban`);
historia('nehemias', 'Nehemías ora y va a Jerusalén', 'NEH 1:1-2:20', '¿Qué ruina te duele tanto como para orar por ella?', 'Nehemías=hombre; Hanani=siervo; Artajerjes/rey=rey; Sanballat/Tobías=hombre*2; ellos/Judíos=siervo*3', `
1:1 palacio | Nehemías@-1,.7, Hanani@1.1,.7 | | tarde
2:1 palacio | Artajerjes@-1.3,.6, Nehemías@1,.7 | trono@-2.5,-.4, copa@.1,1.1~vino
2:9 desierto | Nehemías@-1.2,.7, Sanballat@1.6,.7 | caballo@-2.8,.3~caballo
2:12 ciudad | Nehemías@-1,.7 | ruinas@1,-.9~muros, burro@-2.4,.3 | noche
2:17 ciudad | Nehemías@-1.4,.7, ellos@.8,.7, Sanballat@3,.6 | ruinas@1,-.9`);
historia('muro', 'Reconstruyen el muro', 'NEH 4:1-23', '¿Quién quiere hacerte dejar la obra?', 'Sanballat/Tobías=hombre*2; pueblo/Judíos/nosotros=siervo*4; yo=hombre', `
4:1 ciudad | Sanballat@2.6,.7, pueblo@-.8,.7 | sillaMuro@.4,-.7~muro
4:7 ciudad | Sanballat@2.8,.7, pueblo@-.4,.7, yo@-2.2,.7 | sillaMuro@.4,-.7
4:15 ciudad | pueblo@.8,.7, yo@-1.6,.7 | muro%90@.6,-.9~muro
> 4:18 !cuerno~trompeta`);
historia('ley', 'Esdras lee la Ley', 'NEH 8:1-12', '¿Te da alegría entender la Biblia?', 'pueblo/todos=siervo*4; Esdras/Ezra=sacerdote+rollo; Levitas=sacerdote*2; Nehemías=hombre', `
8:1 ciudad | pueblo@1.4,.8, Esdras@-1.2,.4^.5 | puerta@2.8,-1~puerta, mesa%70@-1.2,.5~púlpito
> 8:6 pueblo arrodilla 3~humilláronse
8:7 ciudad | Levitas@-1.2,.7, pueblo@1.4,.8, Nehemías@-2.6,.6, Esdras@0,.6 | mesa@.2,1.2~comed | luz~gozo`);
historia('ester1', 'Ester llega a ser reina', 'EST 1:1-2:23', '¿Para qué te habrá puesto Dios donde estás?', 'Assuero/Asuero/rey=rey; Vasthi/Vasti=reina; sabios/príncipes=hombre*2; Mardoqueo/Mardochéo=viejo; Esther/Ester=mujer; Hegai=siervo; eunucos=siervo*2', `
1:1 palacio | Assuero@-1.4,.6, sabios@1.4,.6 | trono@-2.6,-.4, mesa@0,1.2~banquete, copa@2.8,1.1~vino
1:9 palacio | Vasthi@1.4,.7, Assuero@-1.4,.6, eunucos@2.8,.6 | trono@-2.6,-.4, corona@.2,1.2~corona
1:13 palacio | Assuero@-1.4,.6, sabios@1,.7 | trono@-2.6,-.4, rollo@0,1.1~letras
2:1 palacio | Assuero@-1.4,.6 | trono@-2.6,-.4
2:5 ciudad | Mardoqueo@-1.1,.7, Esther@.8,.8, Hegai@2.4,.6 |
2:15 palacio | Esther@.7,.8, Assuero@-1.2,.6 | trono@-2.6,-.4, corona@.7,1.5~corona | luz~corona
2:19 ciudad | Mardoqueo@-1.2,.7, eunucos@1.4,.6, Esther@2.9,.8 | puerta@-2.6,-.8`);
historia('ester2', 'Ester se arriesga por su pueblo', 'EST 3:1-5:8', '¿Y si llegaste ahí "para esta hora"?', 'Amán/Hamán=hombre; Assuero/Asuero/rey=rey; Mardoqueo/Mardochéo=viejo; Esther/Ester/reina=reina; Atach/Atac=siervo; siervos=siervo*2', `
3:1 ciudad | Amán@1.1,.7, siervos@2.6,.6, Mardoqueo@-1.2,.7 | puerta@-2.6,-.8
3:8 palacio | Amán@1,.7, Assuero@-1.4,.6 | trono@-2.6,-.4, rollo@0,1.1~escrito
4:1 ciudad | Mardoqueo@-1,.8, Atach@.8,.7, Esther@2.6,.5 | puerta@-2.6,-.8 | tarde
4:9 palacio | Esther@-1,.7, Atach@1,.7, Mardoqueo@2.8,.6 | | tarde
5:1 palacio | Esther@.9,.7, Assuero@-1.4,.6 | trono@-2.6,-.4 | luz
5:5 palacio | Assuero@-1.6,.6, Amán@1.8,.6, Esther@.2,.7 | mesa@.1,1.2~banquete, copa@2.8,1.1~vino`);
historia('ester3', 'Cae Amán y se salva el pueblo', 'EST 5:9-8:17', '¿Qué gran cambio ha hecho Dios en tu historia?', 'Amán/Hamán=hombre; Mardoqueo/Mardochéo=viejo; Zeres/mujer=mujer; Assuero/Asuero/rey=rey; Esther/Ester/reina=reina; Harbona=siervo; Judíos=siervo*3', `
5:9 ciudad | Amán@1,.7, Mardoqueo@-1.4,.6, Zeres@2.4,.7 | puerta@-2.6,-.8
6:1 palacio | Assuero@-1.2,.6, Amán@1.1,.7 | rollo@0,1.1~libro, trono@-2.6,-.4 | noche
6:11 ciudad | Mardoqueo@-.4,.4^.6, Amán@1.2,.8 | caballo@-.4,.3~caballo, corona@2.4,1.1
7:1 palacio | Assuero@-1.6,.6, Esther@.1,.7, Amán@1.8,.7, Harbona@3.2,.6 | mesa@0,1.2~vino
> 7:6 Amán arrodilla~turbó
> 7:10 Amán sale~colgaron
8:1 palacio | Assuero@-1.4,.6, Esther@.4,.7, Mardoqueo@1.8,.7 | trono@-2.6,-.4, rollo@-.2,1.2~escribid
8:15 ciudad | Mardoqueo@-1,.7, Judíos@1.4,.8 | corona@-1,1.6~corona | luz
> 8:17 Judíos salta .3~alegría`);
