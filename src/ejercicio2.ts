class CuentaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    depositar(monto: number): void {
        this.saldo += monto;
    }

    mostrarSaldo(): void {
        console.log("Saldo actual: " + this.saldo);
    }
}

const cuenta = new CuentaBancaria(100);
cuenta.depositar(150);
cuenta.mostrarSaldo();
