module.exports = {
  connection: {
    port: 102,
    host: '192.168.0.10', // Altere para o IP real do seu S7-1200
    rack: 0,
    slot: 1
  },
  // Mapeamento dos endereços do DB1 (Data Block não otimizado no TIA Portal)
  variables: {
    cmdLigar: 'DB1,X0.0',      // Bool: Comando Ligar
    cmdDesligar: 'DB1,X0.1',   // Bool: Comando Desligar
    cmdReset: 'DB1,X0.2',      // Bool: Reset de falha
    refFreq: 'DB1,REAL2',      // Real: Referência de velocidade (0.0 - 50.0 Hz)
    motorLigado: 'DB1,X6.0',   // Bool: Estado do motor (Ligado/Parado)
    falhaVfd: 'DB1,X6.1',      // Bool: Estado de falha do variador
    freqAtual: 'DB1,REAL8',    // Real: Frequência atual lida (entrada analógica)
    corrente: 'DB1,REAL12'     // Real: Corrente atual do motor (entrada analógica)
  },
  pollIntervalMs: 500
};
