// qz.ts
import qz from "qz-tray";

// Optional: disable annoying cert warnings in dev
qz.security.setCertificatePromise((resolve) => {
  resolve("-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----");
});

qz.security.setSignaturePromise((toSign) => {
  return (resolve) => resolve(toSign); // DEV ONLY ❗
});

export async function connectQZ() {
  if (qz.websocket.isActive()) return;

  await qz.websocket.connect();
  console.log("✅ QZ connected");
}

export async function disconnectQZ() {
  if (qz.websocket.isActive()) {
    await qz.websocket.disconnect();
  }
}
