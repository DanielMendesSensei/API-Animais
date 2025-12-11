import prisma from "../config/prisma.js";

class ClassificacaoService {
  async getClassificacao() {
    // Lógica para obter todas as classificações
    const classificacoes = await prisma.classificacao.findMany();
    return classificacoes;
  }
  async createClassificacao(classificacaoData) {
    // Lógica para criar uma nova classificação
    const novaClassificacao = await prisma.classificacao.create({
      data: classificacaoData,
    });
    return novaClassificacao;
  }

  async getClassificacaoById(id) {
    // Lógica para obter uma classificação pelo ID
    const classificacao = await prisma.classificacao.findUnique({
      where: { id: id },
    });
    return classificacao;
  }

  async updateClassificacao(id, classificacaoData) {
    // Lógica para atualizar uma classificação existente
    const classificacaoAtualizada = await prisma.classificacao.update({
      where: { id: id },
      data: classificacaoData,
    });
    return classificacaoAtualizada;
  }
  async deleteClassificacao(id) {
    // Lógica para deletar uma classificação
    const classificacaoDeletada = await prisma.classificacao.delete({
      where: { id: id },
    });
    return classificacaoDeletada;
  }
}

export default new ClassificacaoService();
