# gael — Página web

Descripción

Una página web estática simple lista para publicar en GitHub Pages.

Vista previa

- Abre `index.html` en tu navegador para ver la página localmente.

Ejecutar localmente

- Con VS Code: instala la extensión *Live Server* y pulsa "Go Live".
- Con Python (PowerShell o terminal):

  ```powershell
  python -m http.server 8000
  ```

  y luego abre http://localhost:8000

- Con Node (opcional):

  ```bash
  npx serve .
  ```

Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. En tu proyecto local:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

3. En GitHub: ve a Settings → Pages y activa GitHub Pages desde la rama `main` (root) o usa la carpeta `docs/`.

Atajos con `gh` (opcional):

```bash
# crea repo remoto interactivo y sube el contenido
gh repo create USERNAME/REPO --public --source=. --remote=origin --push
```

Estructura principal de archivos

- `index.html`: página principal
- `script.js` y `js/`: scripts JavaScript
- `css/` y `style.css`: estilos
- `img/`: imágenes

Sugerencias

- Reemplaza `USERNAME/REPO` por tu usuario y nombre de repositorio.
- Si quieres, puedo crear el repo en GitHub y hacer el primer `push` por ti.

Licencia

- Añade un `LICENSE` si quieres que el proyecto tenga una licencia explícita.
