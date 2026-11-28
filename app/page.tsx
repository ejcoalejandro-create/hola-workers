const fechaBuild = new Date().toLocaleString('es-ES', {
  dateStyle: 'long',
  timeStyle: 'short',
  timeZone: 'Europe/Madrid',
});

export default function Inicio() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-3xl font-bold">Hola desde Cloudflare Workers</h1>
      <p className="mt-4 text-lg">Soy Marcos Alejandro.</p>
      <p className="mt-2 text-stone-600">Fecha de build: {fechaBuild}</p>
    </main>
  );
}