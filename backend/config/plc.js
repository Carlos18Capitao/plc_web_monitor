module.exports = {
  connection: {
    port: 102,
    host: '192.168.0.10', // Mantenha o IP real do seu S7-1200
    rack: 0,
    slot: 1
  },
  variables: {
    cmdLigar: 'DB1,X0.0',        // Bool: Comando Ligar
    cmdDesligar: 'DB1,X0.1',     // Bool: Comando Desligar
    cmdReset: 'DB1,X0.2',        // Bool: Reset de falha
    cmdHorario: 'DB1,X0.3',      // Bool: Selecionar sentido Horário (FWD)
    cmdAntiHorario: 'DB1,X0.4',  // Bool: Selecionar sentido Anti-horário (REV)
    refFreq: 'DB1,REAL2',        // Real: Referência de velocidade (0.0 - 50.0 Hz)
    motorLigado: 'DB1,X6.0',     // Bool: Estado do motor (Ligado/Parado)
    falhaVfd: 'DB1,X6.1',        // Bool: Estado de falha do variador
    sentidoAtual: 'DB1,X6.2',    // Bool: 0 = Horário (FWD) | 1 = Anti-horário (REV)
    freqAtual: 'DB1,REAL8',      // Real: Frequência atual lida
    corrente: 'DB1,REAL12'       // Real: Corrente atual do motor
  },
  pollIntervalMs: 500
};
