import { cwd } from "node:process";
import path from "node:path";
import fs from "node:fs";

export const readFile = async (filePath) => {
  try {
    const fullPath = path.isAbsolute(filePath)
      ? filePath
      : path.resolve(cwd(), filePath);

    const stream = fs.createReadStream(fullPath, { encoding: "utf8" });

    stream.on("data", (chunk) => process.stdout.write(chunk));
    stream.on("end", () => process.stdout.write("\n"));
    stream.on("error", () => console.log("Operation failed"));

    await new Promise((resolve) => stream.on("close", resolve));
  } catch {
    console.log("Operation failed");
  }
};

export const createEmptyFile = async (fileName) => {
  try {
    if (!fileName) {
      console.log("Operation failed");
      return;
    }

    const filePath = path.resolve(cwd(), fileName);

    if (fs.existsSync(filePath)) {
      console.log("Operation failed");
      return;
    }

    await fs.promises.writeFile(filePath, "");
  } catch {
    console.log("Operation failed");
  }
};

export const renameFile = async (args) => {
  try {
    if (args.length < 2) {
      console.log("Operation failed");
      return;
    }

    const [sourcePath, newFileName] = args;
    const oldPath = path.isAbsolute(sourcePath)
      ? sourcePath
      : path.resolve(cwd(), sourcePath);

    if (!fs.existsSync(oldPath) || !fs.statSync(oldPath).isFile()) {
      console.log("Operation failed");
      return;
    }

    const dirOfOldFile = path.dirname(oldPath);
    const newPath = path.join(dirOfOldFile, newFileName);

    if (fs.existsSync(newPath)) {
      console.log("Operation failed");
      return;
    }

    await fs.promises.rename(oldPath, newPath);
  } catch {
    console.log("Operation failed");
  }
};

export const copyFile = async (args) => {
  try {
    if (args.length < 2) {
      console.log("Operation failed");
      return;
    }

    const [sourcePath, destDir] = args;

    const srcFullPath = path.isAbsolute(sourcePath)
      ? sourcePath
      : path.resolve(cwd(), sourcePath);

    const destFullPath = path.isAbsolute(destDir)
      ? destDir
      : path.resolve(cwd(), destDir);

    if (
      !fs.existsSync(srcFullPath) ||
      !fs.statSync(srcFullPath).isFile() ||
      !fs.existsSync(destFullPath) ||
      !fs.statSync(destFullPath).isDirectory()
    ) {
      console.log("Operation failed");
      return;
    }

    const fileName = path.basename(srcFullPath);
    const targetPath = path.join(destFullPath, fileName);

    if (fs.existsSync(targetPath)) {
      console.log("Operation failed");
      return;
    }

    const readStream = fs.createReadStream(srcFullPath);
    const writeStream = fs.createWriteStream(targetPath);

    readStream.pipe(writeStream);

    await new Promise((resolve, reject) => {
      readStream.on("error", reject);
      writeStream.on("error", reject);
      writeStream.on("finish", resolve);
    });
  } catch {
    console.log("Operation failed");
  }
};

export const moveFile = async (args) => {
  try {
    if (args.length < 2) {
      console.log("Operation failed");
      return;
    }

    const [sourcePath, destDir] = args;

    const srcFullPath = path.isAbsolute(sourcePath)
      ? sourcePath
      : path.resolve(cwd(), sourcePath);

    const destFullPath = path.isAbsolute(destDir)
      ? destDir
      : path.resolve(cwd(), destDir);

    if (
      !fs.existsSync(srcFullPath) ||
      !fs.statSync(srcFullPath).isFile() ||
      !fs.existsSync(destFullPath) ||
      !fs.statSync(destFullPath).isDirectory()
    ) {
      console.log("Operation failed");
      return;
    }

    const fileName = path.basename(srcFullPath);
    const targetPath = path.join(destFullPath, fileName);

    if (fs.existsSync(targetPath)) {
      console.log("Operation failed");
      return;
    }

    // Copy file first
    const readStream = fs.createReadStream(srcFullPath);
    const writeStream = fs.createWriteStream(targetPath);
    readStream.pipe(writeStream);

    await new Promise((resolve, reject) => {
      readStream.on("error", reject);
      writeStream.on("error", reject);
      writeStream.on("finish", resolve);
    });

    // Delete original after successful copy
    await fs.promises.unlink(srcFullPath);
  } catch {
    console.log("Operation failed");
  }
};

export const deleteFile = async (args) => {
  try {
    if (args.length < 1) {
      console.log("Operation failed");
      return;
    }

    const filePath = args[0];
    const fullPath = path.isAbsolute(filePath)
      ? filePath
      : path.resolve(cwd(), filePath);

    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      console.log("Operation failed");
      return;
    }

    await fs.promises.unlink(fullPath);
  } catch {
    console.log("Operation failed");
  }
};
