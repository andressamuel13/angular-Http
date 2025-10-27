# 🧠 angular-Http - Angular App (con --no-standalone)

## Descripción
Aplicación Angular que lista usuarios desde una API pública usando interceptores y pipes personalizados.

## Funcionalidades
- Interceptor que agrega header `X-App-Name: UserHub`
- Logs de envío y respuesta HTTP
- Manejo de errores global (404 y 500)
- Pipes personalizados:
  - **capitalizeName**: Capitaliza nombres completos
  - **filterByCity**: Filtra usuarios por ciudad

## Capturas
(Agrega tus imágenes con `![texto](ruta.png)`)

## Cómo ejecutar
```bash
npm install
ng serve
