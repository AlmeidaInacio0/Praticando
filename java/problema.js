/*
  Elaborar um progama para um cinema onde o usuario possa digitar o titulo e a duração de um filme em minutos.
   Exiba o titulo do filme e converta a duração para hora e minuto.
   
   1 obter o nome do filme
   2 obter a duração em minutos
   3 converter de miniuto para hora
*/ 


function algoritimo(){
    const titulo = document.getElementById("titulo").value;
    const duracao = document.getElementById("duracao").value;

    const horas = Math.floor(duracao / 60);
    const minutos = duracao - horas * 60;

    document.getElementById("tituloSaida").textContent = titulo.toUpperCase();
    document.getElementById("duracaoSaida").textContent = horas +"hora(s) e" + minutos + "minuto(S)";
};