// Para adicionar a foto: coloque o PNG em public/fotos/ e escreva foto: "/fotos/1.png"
export const alunos = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  numero: i + 1,
  nome: "Nome do aluno",
  foto: "",
}));
