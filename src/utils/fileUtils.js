import { cwd } from "node:process";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import zlib from "node:zlib";

export const calculateHash = async (args) => {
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

    const hash = crypto.createHash("sha256");
    const readStream = fs.createReadStream(fullPath);

    readStream.on("data", (chunk) => hash.update(chunk));

    await new Promise((resolve, reject) => {
      readStream.on("end", resolve);
      readStream.on("error", reject);
    });

    console.log(hash.digest("hex"));
  } catch {
    console.log("Operation failed");
  }
};

export const compressFile = async (args) => {
  try {
    if (args.length < 2) {
      console.log("Operation failed");
      return;
    }

    const sourcePath = path.isAbsolute(args[0])
      ? args[0]
      : path.resolve(cwd(), args[0]);
    const destPath = path.isAbsolute(args[1])
      ? args[1]
      : path.resolve(cwd(), args[1]);

    if (!fs.existsSync(sourcePath) || !fs.statSync(sourcePath).isFile()) {
      console.log("Operation failed");
      return;
    }

    const readStream = fs.createReadStream(sourcePath);
    const writeStream = fs.createWriteStream(destPath);
    const brotli = zlib.createBrotliCompress();

    readStream.pipe(brotli).pipe(writeStream);

    await new Promise((resolve, reject) => {
      readStream.on("error", reject);
      writeStream.on("error", reject);
      brotli.on("error", reject);
      writeStream.on("finish", resolve);
    });
  } catch {
    console.log("Operation failed");
  }
};

export const decompressFile = async (args) => {
  try {
    if (args.length < 2) {
      console.log("Operation failed");
      return;
    }

    const sourcePath = path.isAbsolute(args[0])
      ? args[0]
      : path.resolve(cwd(), args[0]);
    const destPath = path.isAbsolute(args[1])
      ? args[1]
      : path.resolve(cwd(), args[1]);

    if (!fs.existsSync(sourcePath) || !fs.statSync(sourcePath).isFile()) {
      console.log("Operation failed");
      return;
    }

    const readStream = fs.createReadStream(sourcePath);
    const writeStream = fs.createWriteStream(destPath);
    const brotli = zlib.createBrotliDecompress();

    readStream.pipe(brotli).pipe(writeStream);

    await new Promise((resolve, reject) => {
      readStream.on("error", reject);
      writeStream.on("error", reject);
      brotli.on("error", reject);
      writeStream.on("finish", resolve);
    });
  } catch {
    console.log("Operation failed");
  }
};
