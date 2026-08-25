const { Router } = require("express");
const { obterneAnimales, obterneAnimalesPorId, ingresarAnimales, actualizarAnimales, eliminarAnimales } = require("../controllers/animales.controllers");

const router = Router();

router.get("/animales", obterneAnimales);
router.get("/animales/:id", obterneAnimalesPorId);
router.get("/animales", ingresarAnimales);
router.get("/animales", actualizarAnimales);
router.get("/animales", eliminarAnimales);

module.exports = router;