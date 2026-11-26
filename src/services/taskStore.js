import {readFile,writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
const file=fileURLToPath(new URL("../../data/tasks.json",import.meta.url));
export async function readTasks(){try{return JSON.parse(await readFile(file,"utf8"));}catch(e){if(e.code==="ENOENT")return [];throw e;}}
export async function writeTasks(tasks){await writeFile(file,JSON.stringify(tasks,null,2)+"\n","utf8");}