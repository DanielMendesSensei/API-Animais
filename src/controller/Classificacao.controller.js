import ClassificacaoService from "../service/Classificacao.Service.js";
class ClassficaoController {
  async getClassificacao(req, res) {
    try {
      // Lógica para obter a classificação
      const classificacao = await ClassificacaoService.getClassificacao();
      res.status(200).json(classificacao);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async updateClassificacao(req, res) {
    try {
      const { classficacao_id, nomeVulnerabilidade, simbolo, animal } =
        req.body;
      if (!classficacao_id || !nomeVulnerabilidade || !simbolo || !animal) {
        return res.status(400).json({
          error:
            "Classificação ID, nome da vulnerabilidade, símbolo e animal são obrigatórios",
        });
      }
      const updatedClassificacao =
        await ClassificacaoService.updateClassificacao(classficacao_id, {
          nomeVulnerabilidade,
          simbolo,
          animal,
        });
      res.status(200).json(updatedClassificacao);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async deleteClassificacao(req, res) {
    try {
      const classficacao_id = req.params.id;
      if (!classficacao_id) {
        return res
          .status(400)
          .json({ error: "Classificação ID é obrigatório" });
      }
      const deletedClassificacao =
        await ClassificacaoService.deleteClassificacao(classficacao_id);
      res.status(200).json(deletedClassificacao);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  async createClassificacao(req, res) {
    try {
      const { nomeVulnerabilidade, simbolo, animal } = req.body;
      if (!nomeVulnerabilidade || !simbolo || !animal) {
        return res.status(400).json({
          error: "Nome da vulnerabilidade, símbolo e animal são obrigatórios",
        });
      }
      const newClassificacao = await ClassificacaoService.createClassificacao({
        nomeVulnerabilidade,
        simbolo,
        animal,
      });
      res.status(201).json(newClassificacao);
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  }
}

export default new ClassficaoController();
