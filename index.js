#!/usr/bin/env node
import debounce from "lodash.debounce";
import chokidar from "chokidar";
import caporal from "@caporal/core";
import fs from "fs";
import { spawn } from "child_process";
import chalk from "chalk";

const { program } = caporal;

program
  .version("0.0.1")
  .argument("[filename]", "Name of the file to execute")
  .action(async({ args }) => {
    const name = args.filename || "index.js";

    try{
        await fs.promises.access(name);
    }catch(err){
        throw new Error(`Could not find the file ${name}`);
    }

    let proc;
    const start = debounce(() => {
        if(proc){
            proc.kill();
        }
        console.log(chalk.green('>>>Starting Procss.....'))
        proc = spawn('node', [name], {stdio: 'inherit'})
    }, 100);
    chokidar
      .watch(".")
      .on("add", start)
      .on("change", start)
      .on("unlink", start);
  });

program.run();
