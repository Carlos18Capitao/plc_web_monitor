const nodes7 = require('nodes7');
const plcConfig = require('../config/plc');

// const conn = new nodes7();


const conn = new nodes7();
let isConnected = false;
let latestValues = {
  motorLigado: false,
  falhaVfd: false,
  freqAtual: 0,
  corrente: 0,
  refFreq: 0
};

function initPlc(onDataCallback) {
  conn.initiateConnection(plcConfig.connection, (err) => {
    if (err) {
      console.error('Erro ao conectar ao S7-1200:', err);
      isConnected = false;
      // Tenta reconectar após 5 segundos
      setTimeout(() => initPlc(onDataCallback), 5000);
      return;
    }

    isConnected = true;
    console.log('Conectado ao Siemens S7-1200 em', plcConfig.connection.host);

    conn.setTranslationCB((tag) => plcConfig.variables[tag]);
    conn.addItems(Object.keys(plcConfig.variables));

    setInterval(() => {
      if (!isConnected) return;
      conn.readAllItems((readErr, values) => {
        if (readErr) {
          console.error('Erro na leitura do PLC:', readErr);
          return;
        }
        latestValues = values;
        if (typeof onDataCallback === 'function') {
          onDataCallback(values);
        }
      });
    }, plcConfig.pollIntervalMs);
  });
}

function writeTag(tag, value) {
  return new Promise((resolve, reject) => {
    if (!isConnected) {
      return reject(new Error('PLC desconectado'));
    }
    if (!plcConfig.variables[tag]) {
      return reject(new Error(`Tag inválida: ${tag}`));
    }
    conn.writeItems(tag, value, (err) => {
      if (err) return reject(err);
      resolve({ tag, value });
    });
  });
}

function getStatus() {
  return {
    connected: isConnected,
    data: latestValues
  };
}

module.exports = {
  initPlc,
  writeTag,
  getStatus
};