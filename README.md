# Bingo

## Control desde el móvil y tablero para la tele

`movil.html` permite sacar y reiniciar bolas desde el teléfono. `tele.html`
muestra en directo el último número y el tablero completo; ambos comparten la
partida mediante Firebase Realtime Database. La página original `index.html`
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
         "$partidaId": {
           ".read": "$partidaId.matches(/^[a-f0-9]{32}$/)",
           ".write": "$partidaId.matches(/^[a-f0-9]{32}$/)",
           ".validate": "newData.child('actualizado').isNumber() && newData.child('numeros').numChildren() <= 90",
           "numeros": {
             "$indice": {
               ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 90"
             }
           }
         }
       }
     }
   }
   ```

   Cada partida usa un identificador aleatorio de 128 bits. Con estas reglas,
   el enlace/código da permiso para leer y modificar la partida; compártelo
   solo con personas de confianza.
4. Publica los archivos en GitHub Pages y abre `movil.html` en el teléfono.
   Copia el enlace de la tele en el navegador de la televisión. Los dos
   dispositivos deben tener conexión a Internet.