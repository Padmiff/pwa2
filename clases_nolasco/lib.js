const params = new URLSearchParams(window.location.search);
const n = params.get('n');
const d = parseInt(params.get('d')) || 8;

class quickchart {
    constructor(denominador) {
        this.denominador = denominador
    }

    crearCadunos() {
        let cadenas = ""
        for (let i = 0; i < this.denominador; i++) {
            cadenas += "1,"
        }
        cadenas = cadenas.slice(0, -1)
        return cadenas
    }

    generarSrcImg() {
        let url = "https://quickchart.io/chart?cht=p3&chd=t:" + this.crearCadunos()
            + "&chs=500x250&chl=1/" + this.denominador;
        return url;
    }
}

let q = new quickchart(d)
document.getElementById("contenido").innerHTML = '<img src="' + q.generarSrcImg() + '" />';