import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="text-center py-20 px-6">
        <div className="flex justify-center mb-8">
  <Image
    src="/logo-zentrox.png"
    alt="Zentrox Car Wash"
    width={300}
    height={300}
  />
</div>
        <h1 className="text-6xl font-extrabold text-blue-500">
          ZENTROX CAR WASH
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Calidad, brillo y cuidado para tu vehículo
        </p>

        <a
          href="https://wa.me/593991881506"
          target="_blank"
          className="inline-block mt-8 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl text-lg font-bold"
        >
          Reservar por WhatsApp
        </a>
      </section>

      {/* SERVICIOS */}
      <section className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Nuestros Servicios
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-zinc-900 border border-blue-500 rounded-2xl p-6">
            <h3 className="text-3xl font-bold text-blue-400">EXPRESS</h3>

            <ul className="mt-6 space-y-3">
              <li>🚗 Auto $5</li>
              <li>🚙 SUV 2 filas $7</li>
              <li>🚐 SUV 3 filas $9</li>
            </ul>
          </div>

          <div className="bg-zinc-900 border border-yellow-500 rounded-2xl p-6">
            <h3 className="text-3xl font-bold text-yellow-400">
              FULL ⭐
            </h3>

            <ul className="mt-6 space-y-3">
              <li>🚗 Auto $12</li>
              <li>🚙 SUV 2 filas $15</li>
              <li>🚐 SUV 3 filas $18</li>
            </ul>
          </div>

          <div className="bg-zinc-900 border border-purple-500 rounded-2xl p-6">
            <h3 className="text-3xl font-bold text-purple-400">
              VIP 👑
            </h3>

            <ul className="mt-6 space-y-3">
              <li>🚗 Auto $15</li>
              <li>🚙 SUV 2 filas $20</li>
              <li>🚐 SUV 3 filas $23</li>
            </ul>
          </div>

        </div>
      </section>

      {/* PROMOCIONES */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          Promociones
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-green-700 rounded-2xl p-6">
            <h3 className="text-3xl font-bold">
              🎉 Combo Familiar
            </h3>

            <ul className="mt-4 space-y-2">
              <li>🚗 2 Autos Full = $22</li>
              <li>🚙 2 SUV 2 Filas Full = $25</li>
              <li>🚐 2 SUV 3 Filas Full = $32</li>
            </ul>
          </div>

          <div className="bg-purple-700 rounded-2xl p-6">
            <h3 className="text-3xl font-bold">
              💎 VIP WEEK
            </h3>

            <p className="mt-4">
              Lunes a Jueves
            </p>

            <p className="text-xl font-bold mt-2">
              10% OFF en Lavado VIP
            </p>
          </div>

        </div>

      </section>

      {/* COMPARTE Y GANA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">

        <div className="bg-zinc-900 border border-green-500 rounded-2xl p-8 text-center">

          <h2 className="text-4xl font-bold">
            📸 Comparte y Gana
          </h2>

          <p className="mt-4 text-gray-300">
            Sube una foto de tu vehículo y califica nuestro servicio.
          </p>

          <p className="mt-3 text-green-400 font-bold text-xl">
            Obtén 10% de descuento en tu próximo lavado.
          </p>

        </div>

      </section>

      {/* UBICACIÓN */}
      <section className="bg-zinc-950 py-10 text-center">

        <h2 className="text-3xl font-bold">
          📍 La Plazoleta
        </h2>

        <p className="mt-3">
          Av. León Febres Cordero Km 17.5
        </p>

        <p>
          Vía a la Aurora
        </p>

        <p className="mt-4 text-green-400 font-bold">
          WhatsApp: 0991881506
        </p>

      </section>

    </main>
  );
}