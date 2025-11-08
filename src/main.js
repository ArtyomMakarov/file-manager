import readline from "node:readline";
import { chdir } from "node:process";
import os from "node:os";
import {
  printCurrentDirectory,
  goUp,
  changeDirectory,
  listDirectory,
  makeDirectory,
} from "./utils/directoryOperations.js";
import {
  readFile,
  createEmptyFile,
  renameFile,
  copyFile,
  moveFile,
  deleteFile,
} from "./utils/fileOperations.js";
import {
  printEOL,
  printCPUs,
  printHomeDir,
  printSystemUsername,
  printArchitecture,
} from "./utils/osInfo.js";
import {
  calculateHash,
  compressFile,
  decompressFile,
} from "./utils/fileUtils.js";

const startFileManager = () => {
  const usernameArg = process.argv.find((arg) => arg.startsWith("--username="));
  const username = usernameArg ? usernameArg.split("=")[1] : "Anonymous";
  const homeDir = os.homedir();

  chdir(homeDir);

  console.log(`Welcome to the File Manager, ${username}!`);

  printCurrentDirectory();

  console.log("Please enter a command");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
  });

  rl.prompt();

  rl.on("line", async (line) => {
    const [command, ...args] = line.trim().split(" ");
    const fullArg = args.join(" ");

    switch (command) {
      case ".exit":
        console.log(`Thank you for using File Manager, ${username}, goodbye!`);
        rl.close();
        process.exit(0);

      case "up":
        goUp();
        break;

      case "cd":
        changeDirectory(fullArg);
        break;

      case "ls":
        await listDirectory();
        break;

      case "cat":
        await readFile(fullArg);
        break;

      case "add":
        await createEmptyFile(fullArg);
        break;

      case "mkdir":
        await makeDirectory(fullArg);
        break;

      case "rn":
        await renameFile(args);
        break;

      case "cp":
        await copyFile(args);
        break;

      case "mv":
        await moveFile(args);
        break;

      case "rm":
        await deleteFile(args);
        break;

      case "os":
        switch (args[0]) {
          case "--EOL":
            printEOL();
            break;

          case "--cpus":
            printCPUs();
            break;

          case "--homedir":
            printHomeDir();
            break;

          case "--username":
            printSystemUsername();
            break;

          case "--architecture":
            printArchitecture();
            break;

          default:
            console.log("Unknown os command");
            break;
        }

      case "hash":
        await calculateHash(args);
        break;

      case "compress":
        await compressFile(args);
        break;

      case "decompress":
        await decompressFile(args);
        break;

      default:
        console.log(`Unknown command: ${command}`);
        break;
    }

    printCurrentDirectory();
  });

  rl.on("SIGINT", () => {
    console.log(`\nThank you for using File Manager, ${username}, goodbye!`);
    process.exit(0);
  });
};

startFileManager();
