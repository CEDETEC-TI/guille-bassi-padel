# Web Guille Bassi | Pádel

## Qué hay
- `index.html` es la web pública. `panel.html` es la parte privada ("Ingresar").
- `data.js` tiene todos los textos. Lo que dice COMPLETAR se reemplaza ahí.
- `config.js` guarda la conexión con la base. `supabase.sql` crea la tabla.

## Para que los formularios lleguen al panel (una sola vez, ~5 minutos)
1. Crear cuenta gratis en supabase.com y un proyecto nuevo.
2. En el proyecto: SQL Editor > pegar todo `supabase.sql` > Run.
3. Authentication > Users > Add user: poner el mail y contraseña de Guille. **Después, en Authentication > Sign In / Providers, desactivar "Allow new users to sign up"** para que nadie más pueda crear una cuenta.
4. Project Settings > API: copiar "Project URL" y la clave "anon public" en `config.js`.

Sin esos pasos, la web funciona en modo prueba (los formularios quedan solo en el navegador donde se mandan).

## Publicar
GitHub Pages (repositorio público), ver el chat. DNI, CUIT y domicilios nunca van en la web.
