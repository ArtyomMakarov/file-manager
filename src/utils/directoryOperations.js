import { cwd, chdir } from "node:process";
import path from "node:path";
import fs from "node:fs";

export const printCurrentDirectory = () => {
  console.log(`You are currently in ${cwd()}`);
};

export const goUp = () => {
  const currentDir = cwd();
  const parentDir = path.dirname(currentDir);

  if (currentDir !== parentDir) {
    chdir(parentDir);
  }
};

export const changeDirectory = (newDir) => {
  const newPath = path.isAbsolute(newDir)
    ? newDir
    : path.resolve(cwd(), newDir);

  if (fs.existsSync(newPath)) {
    chdir(newPath);
  } else {
    console.log(`Directory ${newPath} does not exist`);
  }
};

export const listDirectory = async () => {
  try {
    const currentDir = cwd();
    const items = await fs.promises.readdir(currentDir, {
      withFileTypes: true,
    });

    const folders = [];
    const files = [];

    for (const item of items) {
      if (item.isDirectory()) {
        folders.push({ Name: item.name, Type: "directory" });
      } else if (item.isFile()) {
        files.push({ Name: item.name, Type: "file" });
      }
    }

    folders.sort((a, b) => a.Name.localeCompare(b.Name));
    files.sort((a, b) => a.Name.localeCompare(b.Name));

    const table = [...folders, ...files];

    console.table(table);
  } catch {
    console.log("Operation failed");
  }
};

export const makeDirectory = async (dirName) => {
  try {
    if (!dirName) {
      console.log("Operation failed");
      return;
    }

    const dirPath = path.resolve(cwd(), dirName);

    if (fs.existsSync(dirPath)) {
      console.log("Operation failed");
      return;
    }

    await fs.promises.mkdir(dirPath);
  } catch {
    console.log("Operation failed");
  }
};
