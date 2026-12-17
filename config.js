// Conexión con Supabase (la base donde se guardan los formularios).
// Se completa una sola vez; ver LEEME.md. Sin esto, los formularios funcionan en modo prueba
// (se guardan solo en este navegador).
window.CONFIG = {
  SUPABASE_URL: "",       // COMPLETAR: ej. https://xxxx.supabase.co
  SUPABASE_ANON_KEY: ""   // COMPLETAR: la clave "anon / public" (es segura de publicar)
};
