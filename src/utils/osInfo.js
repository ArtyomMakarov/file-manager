import os from "node:os";

export const printEOL = () => {
  const eol = os.EOL === "\n" ? "\\n" : "\\r\\n";
  console.log(`EOL is ${eol}`);
};

export const printCPUs = () => {
  const cpus = os.cpus();
  console.log(`Number of CPUs: ${cpus.length}`);
  cpus.forEach((cpu, index) => {
    const speedGHz = (cpu.speed / 1000).toFixed(2);
    console.log(`CPU ${index + 1}: ${cpu.model}, ${speedGHz} GHz`);
  });
};

export const printHomeDir = () => {
  console.log(`Home directory: ${os.homedir()}`);
};

export const printSystemUsername = () => {
  console.log(`System username: ${os.userInfo().username}`);
};

export const printArchitecture = () => {
  console.log(`CPU architecture: ${os.arch()}`);
};
