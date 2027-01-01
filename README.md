# Bingo

## Control desde el móvil y tablero para la tele

`movil.html` permite sacar bolas al azar, marcar o desmarcar números tocando
el tablero, enviar avisos para revisar línea o bingo y marcar el resultado
correcto/incorrecto desde el teléfono. `tele.html` muestra en directo el
último número a la izquierda y el tablero completo a la derecha, además de
animar los avisos y resultados. Ambas páginas usan una única partida fija en
Firebase Realtime Database, sin códigos de sala. La página original `index.html`
continúa funcionando de forma independiente.

### Configuración de Firebase

1. Crea un proyecto en [Firebase](https://console.firebase.google.com/) y una
   Realtime Database.
2. Verifica que los datos de tu app web estén correctos en
   `firebase-config.js`, incluido el `databaseURL` de Realtime Database.
3. En Realtime Database > Reglas, publica estas reglas:

   ```json
   {
     "rules": {
       "partidas": {
         "partida-unica": {
           ".read": true,
           ".write": true,
           ".validate": "newData.child('actualizado').isNumber() && newData.child('numeros').numChildren() <= 90",
           "numeros": {
             "$indice": {
               ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 90"
             }
           },
           "evento": {
             ".validate": "newData.hasChildren(['id', 'tipo', 'emitido'])",
             "id": { ".validate": "newData.isString()" },
             "tipo": {
               ".validate": "newData.isString() && newData.val().matches(/^(line-review|bingo-review|line-correct|line-incorrect|bingo-correct|bingo-incorrect)$/)"
             },
             "emitido": { ".validate": "newData.isNumber()" }
           }
         }
       }
     }
   }
   ```

   Estas reglas permiten que cualquier persona con acceso a la base de datos
   lea y modifique la partida única.
4. Publica los archivos en GitHub Pages y abre `movil.html` en el teléfono.
   Abre `tele.html` en la televisión. Los dos dispositivos deben tener
   conexión a Internet.