import {Router} from "express";
import { AlunoController } from "../controllers/alunoController";

const alunoRouter = Router();
const alunoController = new AlunoController();

/**
 * @swagger
 * components:
 *  schemas:
 *      Aluno:
 *          type: object
 *          required:
 *              - nome
 *              - ra
 *          properties:
 *              nome:
 *                  type: string
 *                  description: Nome do aluno
 *              ra:
 *                  type: string
 *                  description: Registro unico de aluno
 */

/**
 * @swagger
 * /aluno:
 *  get:
 *      summary: Lista todos os alunos
 *      tags: [Aluno]
 *      response:
 *          200:
 *              description: Lista de alunos
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: array
 *                          items:
 *                              $ref: '#/components/schemas/Aluno'
 */
alunoRouter.get("/", (req, res) => alunoController.get(req, res));
alunoRouter.post("/", (req, res) => alunoController.post(req, res));
alunoRouter.put("/:ra", (req, res) => alunoController.put(req, res));

export default alunoRouter;