// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  site: "https://sergioCaceresMC.github.io",
  base: "/LaBibliotecaDeAlejandria/",
  output: "static",

  integrations: [
    starlight({
      title: "C.L.A.U. - v1",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/sergioCaceresMC/C.L.A.U.-controller",
        },
      ],
      sidebar: [
        {
          label: "Librería de python",
          items: [
            // Each item here is one entry in the navigation menu.
            {
              label: "Instalación",
              slug: "python/instalacion",
            },
            {
              label: "Primeros pasos",
              slug: "python/primeros-pasos",
            },
            {
              label: "Configuración",
              slug: "python/configuracion",
            },
            {
              label: "Recolección de datos",
              slug: "python/recoleccion_datos",
            },
            {
              label: "Conexión con Unity",
              slug: "python/unity-python",
            },
            {
              label: "Tabla de funciones",
              slug: "python/funciones",
            },
            {
              label: "Referencias",
              slug: "python/referencias",
            },
          ],
        },
        {
          label: "Microcontrolador",
          items: [
            // Each item here is one entry in the navigation menu.
            {
              label: "Circuito",
              slug: "microcontrolador/circuito",
            },
            {
              label: "Código usando BNO055",
              slug: "microcontrolador/bno055",
            },
            {
              label: "Código usando MPU6050",
              slug: "microcontrolador/mpu6050",
            },
          ],
        },
        {
          label: "Reference",
          autogenerate: { directory: "reference" },
        },
      ],
    }),
  ],
});
