window.onload = function () {
  function mezclar(array) {
    return array.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  }

  const gruposOriginales = [
    [
      { simbolo: "C", Z: 6, A: 12 }, { simbolo: "C", Z: 6, A: 13 }, { simbolo: "C", Z: 7, A: 13 },
      { simbolo: "O", Z: 8, A: 16 }, { simbolo: "O", Z: 8, A: 17 }, { simbolo: "O", Z: 9, A: 17 },
      { simbolo: "N", Z: 7, A: 14 }, { simbolo: "N", Z: 7, A: 15 }, { simbolo: "N", Z: 6, A: 15 },
      { simbolo: "F", Z: 9, A: 18 }, { simbolo: "F", Z: 9, A: 19 }, { simbolo: "F", Z: 8, A: 19 },
      { simbolo: "Ne", Z: 10, A: 20 }, { simbolo: "Ne", Z: 10, A: 21 }, { simbolo: "Na", Z: 11, A: 23 }
    ],
    [
      { simbolo: "Cl", Z: 17, A: 35 }, { simbolo: "Cl", Z: 17, A: 37 }, { simbolo: "Cl", Z: 17, A: 36 },
      { simbolo: "K", Z: 19, A: 39 }, { simbolo: "K", Z: 19, A: 40 }, { simbolo: "K", Z: 20, A: 40 },
      { simbolo: "Ca", Z: 20, A: 42 }, { simbolo: "Ca", Z: 20, A: 44 }, { simbolo: "Ca", Z: 21, A: 44 },
      { simbolo: "S", Z: 16, A: 32 }, { simbolo: "S", Z: 16, A: 34 }, { simbolo: "S", Z: 15, A: 34 },
      { simbolo: "P", Z: 15, A: 31 }, { simbolo: "P", Z: 15, A: 32 }, { simbolo: "Ar", Z: 18, A: 36 }
    ],
    [
      { simbolo: "Fe", Z: 26, A: 56 }, { simbolo: "Fe", Z: 26, A: 57 }, { simbolo: "Fe", Z: 25, A: 57 },
      { simbolo: "Cu", Z: 29, A: 63 }, { simbolo: "Cu", Z: 29, A: 65 }, { simbolo: "Cu", Z: 30, A: 65 },
      { simbolo: "Zn", Z: 30, A: 64 }, { simbolo: "Zn", Z: 30, A: 66 }, { simbolo: "Zn", Z: 31, A: 66 },
      { simbolo: "Ni", Z: 28, A: 58 }, { simbolo: "Ni", Z: 28, A: 60 }, { simbolo: "Ni", Z: 27, A: 60 },
      { simbolo: "Mn", Z: 25, A: 54 }, { simbolo: "Mn", Z: 25, A: 55 }, { simbolo: "Cr", Z: 24, A: 52 }
    ],
    [
      { simbolo: "H", Z: 1, A: 1 }, { simbolo: "H", Z: 1, A: 2 }, { simbolo: "H", Z: 2, A: 2 },
      { simbolo: "He", Z: 2, A: 3 }, { simbolo: "He", Z: 2, A: 4 }, { simbolo: "He", Z: 1, A: 4 },
      { simbolo: "Li", Z: 3, A: 6 }, { simbolo: "Li", Z: 3, A: 7 }, { simbolo: "Li", Z: 2, A: 7 },
      { simbolo: "Be", Z: 4, A: 9 }, { simbolo: "Be", Z: 4, A: 10 }, { simbolo: "Be", Z: 3, A: 10 },
      { simbolo: "B", Z: 5, A: 10 }, { simbolo: "B", Z: 5, A: 11 }, { simbolo: "C", Z: 6, A: 13 }
    ]
  ];

  const contenedor = document.getElementById("contenedor");
  const botones = document.getElementById("botones");

  gruposOriginales.forEach((grupoOriginal, index) => {
    const btn = document.createElement("button");
    btn.textContent = `Grupo ${index + 1}`;
    btn.onclick = () => mostrarGrupo(index);
    botones.appendChild(btn);

    const divGrupo = document.createElement("div");
    divGrupo.className = "grupo";
    divGrupo.id = `grupo${index}`;

    const titulo = document.createElement("div");
    titulo.className = "titulo-grupo";
    titulo.textContent = `Grupo ${index + 1}`;
    divGrupo.appendChild(titulo);

    const nucleosDiv = document.createElement("div");
    nucleosDiv.className = "nucleos";
    divGrupo.appendChild(nucleosDiv);

    const resultado = document.createElement("div");
    resultado.className = "resultado";
    divGrupo.appendChild(resultado);

    const botonReset = document.createElement("button");
    botonReset.className = "validar";
    botonReset.textContent = "🔄 Reiniciar grupo";
    botonReset.onclick = () => reiniciarGrupo(index);
    divGrupo.appendChild(botonReset);

    contenedor.appendChild(divGrupo);
  });

  function mostrarGrupo(index) {
    gruposOriginales.forEach((_, i) => {
      document.getElementById(`grupo${i}`).style.display = i === index ? "block" : "none";
    });
    reiniciarGrupo(index);
  }

  function reiniciarGrupo(index) {
    const grupo = mezclar([...gruposOriginales[index]]);
    const divGrupo = document.getElementById(`grupo${index}`);
    const nucleosDiv = divGrupo.querySelector(".nucleos");
    const resultado = divGrupo.querySelector(".resultado");
    nucleosDiv.innerHTML = "";
    resultado.textContent = "";

    let seleccionados = [];
    let paresRestantes = grupo.filter((a, i) =>
      grupo.some((b, j) => i !== j && a.Z === b.Z && a.A !== b.A)
    ).length / 2;

    grupo.forEach((nucleo) => {
      const div = document.createElement("div");
      div.className = "nucleo";
      div.innerHTML = `<sup>${nucleo.A}</sup><sub>${nucleo.Z}</sub>${nucleo.simbolo}`;
      div.dataset.Z = nucleo.Z;
      div.dataset.A = nucleo.A;
      div.onclick = () => {
        if (seleccionados.includes(div)) {
          seleccionados = seleccionados.filter(d => d !== div);
          div.classList.remove("seleccionado");
        } else if (seleccionados.length < 2) {
          seleccionados.push(div);
          div.classList.add("seleccionado");
        }

        if (seleccionados.length === 2) {
          const [a, b] = seleccionados;
          const z1 = parseInt(a.dataset.Z), z2 = parseInt(b.dataset.Z);
          const a1 = parseInt(a.dataset.A), a2 = parseInt(b.dataset.A);

          if (z1 === z2 && a1 !== a2) {
            a.remove();
            b.remove();
            paresRestantes--;
            resultado.textContent = paresRestantes === 0
              ? "🎉 Todas las parejas de isótopos han sido encontradas."
              : "✅ ¡Correcto! Son isótopos.";
          } else {
            resultado.textContent = "❌ No son isótopos.";
          }

          seleccionados.forEach(d => d.classList.remove("seleccionado"));
          seleccionados = [];
        }
      };
      nucleosDiv.appendChild(div);
    });
  }
};
