import { test } from "node:test";
import assert from "node:assert/strict";
import { fotoAncho } from "../src/utils/fotos.js";

test("pide a Cloudinary la foto del ancho justo y deja intactas las demás", () => {
  assert.equal(
    fotoAncho("https://res.cloudinary.com/demo/image/upload/v1/recetas/a.jpg", 640),
    "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_640/v1/recetas/a.jpg",
  );
  assert.equal(fotoAncho("https://ejemplo.com/a.jpg", 640), "https://ejemplo.com/a.jpg");
});
